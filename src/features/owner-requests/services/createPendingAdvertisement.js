const mongoose = require('mongoose');
const Advertisement = require('../../advertisements/models/advertisementModel');
const Region = require('../../regions/models/regionModel');
const City = require('../../cities/models/cityModel');
const APIError = require('../../../utils/apiError');
const { getRelativeImagePath, deleteImageFile } = require('../../../utils/imageUrl');
const { findRegionForCoordinates } = require('../../../utils/geospatial');
const { normalizeMapUrl, fillCoordinatesFromMapUrlAsync } = require('../../../utils/googleMapsUrl');
const { normalizeDescriptionHtml } = require('../../../utils/descriptionHtml');
const { normalizeStay } = require('../../advertisements/stayOptions');
const { normalizeTickets } = require('../../advertisements/ticketOptions');
const { convertStayToUsd, convertTicketsToUsd } = require('../../../../utils/exchangeRate');

const { GALLERY_MAX } = require('../../advertisements/galleryLimit');

const imageKey = (value) => {
    if (!value || typeof value !== 'string') return '';
    return getRelativeImagePath(value.trim());
};

const parseImageList = (value) => {
    if (value === undefined || value === null || value === '') return null;
    let list = value;
    if (typeof value === 'string') {
        const trimmed = value.trim();
        if (!trimmed) return [];
        try {
            const parsed = JSON.parse(trimmed);
            list = Array.isArray(parsed) ? parsed : [parsed];
        } catch (_) {
            list = trimmed.split(',').map((item) => item.trim()).filter(Boolean);
        }
    }
    if (!Array.isArray(list)) list = [list];
    return [...new Set(list.map((item) => imageKey(String(item || ''))).filter(Boolean))];
};

const collectUploaded = (req, fieldNames, folder) => {
    const names = new Set(fieldNames);
    const files = [];
    if (req.file && names.has(req.file.fieldname)) files.push(req.file);
    if (Array.isArray(req.files)) {
        req.files.forEach((file) => {
            if (!file.fieldname || names.has(file.fieldname)) files.push(file);
        });
    } else if (req.files && typeof req.files === 'object') {
        fieldNames.forEach((name) => {
            if (Array.isArray(req.files[name])) files.push(...req.files[name]);
        });
    }
    return files.map((file) => `${folder}/${file.filename}`);
};

const galleryWithoutMain = (list, mainImage) => {
    const main = imageKey(mainImage);
    const out = [];
    (Array.isArray(list) ? list : []).forEach((item) => {
        const path = imageKey(typeof item === 'string' ? item : '');
        if (!path || path === main || out.includes(path)) return;
        out.push(path);
    });
    return out;
};

const discardNewUploads = (uploaded) => {
    (uploaded || []).forEach((img) => deleteImageFile(img));
};

const createPendingAdvertisement = async (req) => {
    const {
        title,
        description,
        type,
        location,
        address,
        latitude,
        longitude,
        region,
        image,
        images,
    } = req.body;

    if (!title || !String(title).trim()) {
        throw new APIError('validation.titleRequired', 400);
    }

    const validCategory = req.validatedAdData?.validCategory;
    const validUnitType = req.validatedAdData?.validUnitType;
    const resolvedType = req.validatedAdData?.resolvedType || type || 'apartment';
    const attributes = req.validatedAdData?.sanitizedAttributes || {};
    const pricing = req.validatedAdData?.pricing || { finalPrice: 0 };

    const uploadedMain = collectUploaded(req, ['image'], 'advertisements');
    const uploadedGallery = collectUploaded(req, ['images'], 'advertisements');
    let mainImage = uploadedMain[0] || '';
    if (!mainImage && image && typeof image === 'string' && image.trim() !== '') {
        mainImage = imageKey(image);
    }

    const keptGallery = parseImageList(req.body.gallery);
    const listedGallery = parseImageList(images);
    const seedGallery = keptGallery !== null ? keptGallery : (listedGallery || []);
    let imageList = galleryWithoutMain([...seedGallery, ...uploadedGallery], mainImage);

    if (!mainImage && keptGallery === null && uploadedGallery.length === 0 && imageList.length > 0) {
        mainImage = imageList[0];
        imageList = imageList.slice(1);
    }

    if (imageList.length > GALLERY_MAX) {
        discardNewUploads([...uploadedGallery, ...uploadedMain]);
        throw new APIError('errors.advertisementGalleryLimit', 400);
    }

    let parsedLat = (latitude !== undefined && latitude !== null && latitude !== '' && !isNaN(Number(latitude))) ? Number(latitude) : null;
    let parsedLng = (longitude !== undefined && longitude !== null && longitude !== '' && !isNaN(Number(longitude))) ? Number(longitude) : null;

    const mapUrl = normalizeMapUrl(req.body.mapUrl);
    if (mapUrl === null) {
        discardNewUploads([...uploadedGallery, ...uploadedMain]);
        throw new APIError('validation.invalidMapUrl', 400);
    }
    const filledCoords = await fillCoordinatesFromMapUrlAsync(mapUrl, parsedLat, parsedLng);
    parsedLat = filledCoords.latitude;
    parsedLng = filledCoords.longitude;

    let finalCity = (req.body.city && mongoose.Types.ObjectId.isValid(req.body.city)) ? req.body.city : null;
    let finalRegion = region && mongoose.Types.ObjectId.isValid(region) ? region : null;

    if (finalRegion && !finalCity) {
        const regDoc = await Region.findById(finalRegion);
        if (regDoc && regDoc.city) {
            finalCity = regDoc.city;
        }
    }

    if (parsedLat !== null && parsedLng !== null) {
        if (!finalCity) {
            const activeCities = await City.find({ active: true, 'points.2': { $exists: true } });
            const matchedCity = findRegionForCoordinates(parsedLat, parsedLng, activeCities);
            if (matchedCity) {
                finalCity = matchedCity._id;
            }
        }
        if (!finalRegion) {
            const regFilter = { active: true, 'points.2': { $exists: true } };
            if (finalCity) regFilter.city = finalCity;
            const activeRegions = await Region.find(regFilter);
            const matchedRegion = findRegionForCoordinates(parsedLat, parsedLng, activeRegions);
            if (matchedRegion) {
                finalRegion = matchedRegion._id;
                if (!finalCity && matchedRegion.city) {
                    finalCity = matchedRegion.city;
                }
            }
        }
    }

    return Advertisement.create({
        title: String(title).trim(),
        titleAr: req.body.titleAr ? String(req.body.titleAr).trim() : '',
        description: normalizeDescriptionHtml(description),
        descriptionAr: normalizeDescriptionHtml(req.body.descriptionAr),
        type: resolvedType,
        unitType: validUnitType,
        price: pricing.finalPrice,
        pricing,
        location: location ? String(location).trim() : '',
        locationAr: req.body.locationAr ? String(req.body.locationAr).trim() : '',
        address: address ? String(address).trim() : '',
        addressAr: req.body.addressAr ? String(req.body.addressAr).trim() : '',
        latitude: parsedLat,
        longitude: parsedLng,
        mapUrl,
        category: validCategory,
        city: finalCity,
        region: finalRegion,
        image: mainImage,
        images: imageList,
        attributes,
        status: 'pending',
        owner: null,
        active: false,
        isFlashSale: false,
        stay: await convertStayToUsd(normalizeStay(req.body.stay), req.body.currency || req.body.pricing?.currency || 'USD'),
        tickets: await convertTicketsToUsd(normalizeTickets(req.body.tickets) || [], req.body.currency || req.body.pricing?.currency || 'USD'),
    });
};

module.exports = { createPendingAdvertisement };