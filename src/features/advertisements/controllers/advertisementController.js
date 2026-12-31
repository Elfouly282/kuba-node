const mongoose = require('mongoose');
const Advertisement = require('../models/advertisementModel');
const UnitType = require('../../unit-types/models/unitTypeModel');
const Category = require('../../categories/models/categoryModel');
const Region = require('../../regions/models/regionModel');
const City = require('../../cities/models/cityModel');
const User = require('../../auth/models/userModel');
const APIError = require('../../../utils/apiError');
const { SuccessResponse, FailResponse } = require('../../../utils/apiResponse');
const { getImageUrl, getRelativeImagePath, deleteImageFile } = require('../../../utils/imageUrl');
const { findRegionForCoordinates } = require('../../../utils/geospatial');
const { normalizeMapUrl } = require('../../../utils/googleMapsUrl');
const { searchAdvertisements, isPublicListing } = require('../../search/listingSearch');
const { attachDetailsHtml } = require('../presentDetails');
const { normalizeDescriptionHtml } = require('../../../utils/descriptionHtml');
const { resolveBooking } = require('../../bookings/bookingMode');
const { normalizeTickets, presentTickets } = require('../ticketOptions');
const { attachHasRooms } = require('../hasRooms');
const { findSuggestions } = require('../suggestions');
const { isAdminApiRequest } = require('../../../utils/activeFilter');
const { convertPricingToUsd, convertStayToUsd, convertTicketsToUsd, convertListingDocToUsd, resolveRequestCurrency } = require('../../../../utils/exchangeRate');
const { normalizeContactEmail, isValidEmail } = require('../../owner-requests/utils/ownerContactVerification');
const {
    applyListingMediaFromRequest,
    presentSpaces,
    presentAmenityDetails,
    photoCompleteness,
    canSeeListingSecrets,
} = require('../../listings/listingSpaces');

const OWNER_PUBLIC_FIELDS = 'name email phone avatar';
const OWNER_ADMIN_FIELDS = 'name email phone avatar contactEmail';

const ownerPopulateFields = (req) => (isAdminApiRequest(req) ? OWNER_ADMIN_FIELDS : OWNER_PUBLIC_FIELDS);

const applyOwnerContactEmail = (ownerUser, rawContactEmail, { requiredIfMissing = false } = {}) => {
    const incoming = rawContactEmail === undefined || rawContactEmail === null
        ? ''
        : normalizeContactEmail(rawContactEmail);

    if (incoming) {
        if (!isValidEmail(incoming)) {
            return new APIError('errors.invalidEmail', 400);
        }
        ownerUser.contactEmail = incoming;
        return null;
    }

    if (requiredIfMissing && !ownerUser.contactEmail) {
        return new APIError('errors.missingFields', 400);
    }

    return null;
};

const { GALLERY_MAX } = require('../galleryLimit');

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

const formatAdvertisement = (doc, req) => {
    if (!doc) return null;
    const obj = typeof doc.toJSON === 'function' ? doc.toJSON() : { ...doc };

    const mainKey = imageKey(obj.image || '');
    const galleryKeys = galleryWithoutMain(obj.images, mainKey).slice(0, GALLERY_MAX);
    obj.image = mainKey ? getImageUrl(mainKey) : '';
    obj.gallery = galleryKeys.map((img) => getImageUrl(img)).filter(Boolean);
    obj.images = [mainKey, ...galleryKeys].filter(Boolean).map((img) => getImageUrl(img)).filter(Boolean);

    if (obj.category && typeof obj.category === 'object' && obj.category.image) {
        obj.category.image = getImageUrl(obj.category.image);
    }
    if (obj.category?.section && typeof obj.category.section === 'object' && obj.category.section.image) {
        obj.category.section.image = getImageUrl(obj.category.section.image);
    }
    if (obj.city && typeof obj.city === 'object' && obj.city.image) {
        obj.city.image = getImageUrl(obj.city.image);
    }
    if (obj.region && typeof obj.region === 'object') {
        delete obj.region.image;
    }

    if (obj.owner && typeof obj.owner === 'object') {
        const ownerContactEmail = obj.owner.contactEmail || null;
        const ownerEmail = obj.owner.email;
        const ownerPhone = obj.owner.phone;
        const ownerIdValue = obj.owner._id || obj.owner.id;
        obj.owner = {
            id: ownerIdValue,
            name: obj.owner.name,
            avatar: obj.owner.avatar ? getImageUrl(obj.owner.avatar) : '',
        };
        if (isAdminApiRequest(req) || canSeeListingSecrets(req, ownerIdValue)) {
            obj.owner.email = ownerEmail;
            obj.owner.phone = ownerPhone;
        }
        if (isAdminApiRequest(req)) {
            obj.owner.contactEmail = ownerContactEmail;
        }
    }

    if (!obj.pricing || typeof obj.pricing !== 'object') {
        obj.pricing = {
            basePrice: obj.price || 0,
            finalPrice: obj.price || 0,
            discountType: 'none',
            discountValue: 0,
            currency: 'USD',
            pricingUnit: 'per_night',
            minDuration: 1,
        };
    }

    delete obj.policies;

    obj.hasRooms = false;
    obj.tickets = presentTickets(obj.tickets, getImageUrl);
    obj.booking = resolveBooking(obj, { requiresRoom: false });

    const locale = req?.locale || 'en';
    const ownerId = obj.owner?.id || obj.owner?._id || obj.owner;
    const secrets = canSeeListingSecrets(req, ownerId);
    obj.spaces = presentSpaces(obj.spaces, locale);
    obj.amenityDetails = presentAmenityDetails(obj.amenityDetails, { secrets, locale });
    obj.photoCompleteness = photoCompleteness(obj.spaces);

    return obj;
};

const { validateAttributes, buildPricingData } = require('../middleware/advertisementMiddleware');
const { normalizeStay } = require('../stayOptions');
const { presentCancellationPolicy, loadCancellationPolicy } = require('../../policies/policyService');

const mergeSearchInput = (req) => {
    const body = req.body && typeof req.body === 'object' && !Array.isArray(req.body) ? req.body : {};
    return { ...req.query, ...body };
};

const presentAdvertisements = async (advertisements, availability, req) => {
    const list = advertisements.map((ad) => {
        const obj = formatAdvertisement(ad, req);
        const slot = availability && availability[String(ad._id)];
        if (slot) obj.availability = slot;
        return obj;
    });
    await attachHasRooms(list);
    await attachDetailsHtml(list, req);
    return list;
};

const presentOne = async (doc, req) => {
    const obj = formatAdvertisement(doc, req);
    if (!obj) return null;
    await attachHasRooms([obj]);
    await attachDetailsHtml([obj], req);
    obj.cancellationPolicy = presentCancellationPolicy(await loadCancellationPolicy());
    return obj;
};

exports.getAll = async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return SuccessResponse.ok(res, {
            results: 0,
            data: { advertisements: [] },
            dbConnected: false,
        });
    }

    const input = mergeSearchInput(req);
    if (req.user && (req.user.role === 'owner' || req.user.role === 'advertiser')) {
        input.owner = String(req.user._id);
    }

    const isAdmin = req.user?.role === 'admin';
    const canSeeInactive = isAdmin
        || isAdminApiRequest(req)
        || req.user?.role === 'owner'
        || req.user?.role === 'advertiser';
    const limitParam = req.query.limit;
    const unbounded = limitParam === '0' || limitParam === 'all'
        || (canSeeInactive && (limitParam === undefined || limitParam === ''));
    const result = await searchAdvertisements(input, {
        strict: false,
        defaultPublic: !canSeeInactive,
        defaultLimit: canSeeInactive ? 500 : 100,
        unbounded,
        locale: req.locale,
        adminPrices: canSeeInactive,
        currency: resolveRequestCurrency(req, { admin: canSeeInactive }),
    });

    SuccessResponse.ok(res, {
        results: result.advertisements.length,
        total: result.total,
        page: result.page,
        totalPages: result.totalPages,
        data: {
            advertisements: await presentAdvertisements(result.advertisements, result.availability, req),
        },
    });
};

const listingTitle = (ad, locale) => (
    locale === 'ar' ? (ad.titleAr || ad.title || '') : (ad.title || ad.titleAr || '')
);

exports.searchMap = async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return SuccessResponse.ok(res, {
            results: 0,
            total: 0,
            data: { pins: [], unmappedCount: 0, filters: {} },
            dbConnected: false,
        });
    }

    const result = await searchAdvertisements(mergeSearchInput(req), {
        strict: true,
        defaultPublic: true,
        unbounded: true,
        locale: req.locale,
        currency: resolveRequestCurrency(req),
    });

    const locale = req.locale || 'en';
    const pins = [];
    let unmappedCount = 0;

    result.advertisements.forEach((ad) => {
        const lat = Number(ad.latitude);
        const lng = Number(ad.longitude);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
            unmappedCount += 1;
            return;
        }
        pins.push({
            id: ad._id,
            title: listingTitle(ad, locale),
            latitude: lat,
            longitude: lng,
            price: ad.pricing?.finalPrice ?? ad.price ?? 0,
            currency: ad.pricing?.currency || 'USD',
            pricingUnit: ad.pricing?.pricingUnit || 'per_night',
            image: ad.image ? getImageUrl(ad.image) : '',
            ratingAverage: ad.ratingAverage || 0,
            ratingCount: ad.ratingCount || 0,
            type: ad.type || '',
        });
    });

    SuccessResponse.ok(res, {
        results: pins.length,
        total: result.total,
        data: {
            filters: result.applied,
            pins,
            unmappedCount,
        },
    });
};

exports.search = async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return SuccessResponse.ok(res, {
            results: 0,
            total: 0,
            page: 1,
            totalPages: 1,
            data: { advertisements: [], filters: {} },
            dbConnected: false,
        });
    }

    const result = await searchAdvertisements(mergeSearchInput(req), {
        strict: true,
        defaultPublic: true,
        defaultLimit: 20,
        maxLimit: 100,
        locale: req.locale,
        currency: resolveRequestCurrency(req),
    });

    SuccessResponse.ok(res, {
        results: result.advertisements.length,
        total: result.total,
        page: result.page,
        totalPages: result.totalPages,
        data: {
            filters: result.applied,
            advertisements: await presentAdvertisements(result.advertisements, result.availability, req),
        },
    });
};

exports.getSuggestions = async (req, res, next) => {
    if (mongoose.connection.readyState !== 1) {
        return SuccessResponse.ok(res, {
            data: { suggestions: [] },
            dbConnected: false,
        });
    }

    const result = await findSuggestions(req.params.id, req.query);
    if (!result) return next(new APIError('errors.advertisementNotFound', 404));

    const ids = result.suggestions.map((item) => item.id);
    const meta = new Map(result.suggestions.map((item) => [String(item.id), item]));
    const docs = ids.length
        ? await Advertisement.find({ _id: { $in: ids } })
            .populate('category', 'name nameAr image')
            .populate('city', 'name nameAr image')
            .populate('region', 'name nameAr')
            .populate('unitType', 'name nameAr slug icon')
            .populate('owner', 'name email phone')
        : [];
    const order = new Map(ids.map((id, index) => [String(id), index]));
    docs.sort((a, b) => order.get(String(a._id)) - order.get(String(b._id)));

    const suggestions = (await presentAdvertisements(docs, null, req)).map((ad) => {
        const extra = meta.get(String(ad.id || ad._id)) || {};
        return {
            ...ad,
            suggestionType: extra.bookingType || '',
            suggestionTypeKey: extra.typeKey || '',
            bookingMode: extra.bookingMode || ad.booking?.mode || '',
        };
    });

    SuccessResponse.ok(res, {
        results: suggestions.length,
        data: {
            advertisementId: result.advertisementId,
            typeKey: result.typeKey,
            bookingType: result.bookingType,
            excludesAccommodation: Boolean(result.excludesAccommodation),
            stay: result.stay,
            suggestions,
        },
    });
};

exports.getOne = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidAdvertisementId', 400));
    }

    const advertisement = await Advertisement.findById(req.params.id)
        .populate('category', 'name nameAr image')
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr')
        .populate('unitType', 'name nameAr description descriptionAr slug icon pricingUnits defaultPricingUnit')
        .populate('owner', ownerPopulateFields(req));

    if (!advertisement) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    const isAdmin = req.user?.role === 'admin';
    const canSeeInactive = isAdmin
        || isAdminApiRequest(req)
        || req.user?.role === 'owner'
        || req.user?.role === 'advertiser';
    if (!isPublicListing(advertisement) && !canSeeInactive) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    if (req.user && (req.user.role === 'owner' || req.user.role === 'advertiser')) {
        const ownerId = advertisement.owner?._id || advertisement.owner;
        if (String(ownerId) !== String(req.user._id)) {
            return next(new APIError('errors.adNotOwned', 403));
        }
    }

    const presented = await presentOne(advertisement, req);
    const { listingReviewSummary } = require('../../reviews/reviewService');
    presented.reviews = await listingReviewSummary(advertisement._id, { limit: 5 });

    SuccessResponse.ok(res, {
        data: { advertisement: presented },
    });
};

exports.create = async (req, res, next) => {
    const {
        title,
        description,
        type,
        unitType,
        location,
        address,
        latitude,
        longitude,
        category,
        region,
        status,
        active,
        image,
        images,
    } = req.body;

    let validCategory = req.validatedAdData?.validCategory;
    let validUnitType = req.validatedAdData?.validUnitType;
    let resolvedType = req.validatedAdData?.resolvedType || type || 'apartment';
    let attributes = req.validatedAdData?.sanitizedAttributes;
    let pricing = req.validatedAdData?.pricing;

    if (!req.validatedAdData) {
        if ((!title || !String(title).trim()) && req.body.titleAr) {
            title = String(req.body.titleAr).trim();
        }
        if (!title || !String(title).trim()) {
            return next(new APIError('validation.titleRequired', 400));
        }
        if (category && mongoose.Types.ObjectId.isValid(category)) {
            const catExists = await Category.findById(category);
            if (!catExists) return next(new APIError('errors.categoryNotFound', 400));
            validCategory = catExists._id;
        }
        if (unitType && mongoose.Types.ObjectId.isValid(unitType)) {
            const utDoc = await UnitType.findById(unitType);
            if (!utDoc) return next(new APIError('errors.unitTypeNotFound', 400));
            validUnitType = utDoc._id;
            resolvedType = utDoc.slug || resolvedType;
        } else if (type && typeof type === 'string') {
            const utDoc = await UnitType.findOne({ slug: type.toLowerCase() });
            if (utDoc) validUnitType = utDoc._id;
        }
        let rawAttributes = {};
        if (req.body.attributes) {
            if (typeof req.body.attributes === 'string') {
                try { rawAttributes = JSON.parse(req.body.attributes); } catch (_) { rawAttributes = {}; }
            } else if (typeof req.body.attributes === 'object') {
                rawAttributes = req.body.attributes;
            }
        }
        const attrValidation = await validateAttributes(validUnitType, rawAttributes);
        if (!attrValidation.valid) {
            return FailResponse.badRequest(res, {
                message: 'Validation failed for unit attributes',
                errors: attrValidation.errors,
            });
        }
        attributes = attrValidation.sanitized;
        pricing = buildPricingData(req.body);
    }

    const incomingCurrency = req.body['pricing.currency'] || req.body.pricing?.currency || req.body.currency || pricing?.currency || 'USD';
    pricing = await convertPricingToUsd({ ...(pricing || buildPricingData(req.body)), currency: incomingCurrency });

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
        return next(new APIError('errors.advertisementGalleryLimit', 400));
    }

    const parsedLat = (latitude !== undefined && latitude !== null && latitude !== '' && !isNaN(Number(latitude))) ? Number(latitude) : null;
    const parsedLng = (longitude !== undefined && longitude !== null && longitude !== '' && !isNaN(Number(longitude))) ? Number(longitude) : null;

    const mapUrl = normalizeMapUrl(req.body.mapUrl);
    if (mapUrl === null) {
        discardNewUploads([...uploadedGallery, ...uploadedMain]);
        return next(new APIError('validation.invalidMapUrl', 400));
    }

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

    const advertisement = await Advertisement.create({
        title: title.trim(),
        titleAr: req.body.titleAr ? String(req.body.titleAr).trim() : '',
        description: normalizeDescriptionHtml(description),
        descriptionAr: normalizeDescriptionHtml(req.body.descriptionAr),
        type: resolvedType,
        unitType: validUnitType,
        price: pricing.finalPrice,
        pricing,
        location: location ? location.trim() : '',
        locationAr: req.body.locationAr ? String(req.body.locationAr).trim() : '',
        address: address ? address.trim() : '',
        addressAr: req.body.addressAr ? String(req.body.addressAr).trim() : '',
        latitude: parsedLat,
        longitude: parsedLng,
        mapUrl,
        category: validCategory,
        city: finalCity,
        region: finalRegion,
        image: mainImage,
        images: imageList,
        attributes: attributes || {},
        status: status || 'published',
        owner: (req.user?.role === 'admin' && req.body.owner && mongoose.Types.ObjectId.isValid(req.body.owner)) ? req.body.owner : (req.user?._id || null),
        active: active !== undefined ? (String(active) === 'true' || active === true) : true,
        isFlashSale: req.body.isFlashSale === true || req.body.isFlashSale === 'true',
        stay: await convertStayToUsd(normalizeStay(req.body.stay), incomingCurrency),
        tickets: await convertTicketsToUsd(normalizeTickets(req.body.tickets) || [], incomingCurrency),
    });

    applyListingMediaFromRequest(advertisement, req, 'advertisements');
    if (advertisement.isModified?.('spaces') || advertisement.isModified?.('amenityDetails') || req.body.spaces !== undefined || req.body.amenityDetails !== undefined) {
        await advertisement.save();
    }

    const populated = await Advertisement.findById(advertisement._id)
        .populate('category', 'name nameAr image')
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr')
        .populate('unitType', 'name nameAr description descriptionAr slug icon pricingUnits defaultPricingUnit')
        .populate('owner', ownerPopulateFields(req));

    SuccessResponse.created(res, {
        message: req.t ? req.t('messages.advertisementCreated') : 'Listing created successfully.',
        data: { advertisement: await presentOne(populated, req) },
    });
};

exports.update = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidAdvertisementId', 400));
    }

    const advertisement = await Advertisement.findById(req.params.id);
    if (!advertisement) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    if (req.user && (req.user.role === 'owner' || req.user.role === 'advertiser')) {
        const ownerId = advertisement.owner?._id || advertisement.owner;
        if (String(ownerId) !== String(req.user._id)) {
            return next(new APIError('errors.adNotOwned', 403));
        }
    }

    await convertListingDocToUsd(advertisement);

    if (req.user && req.user.role === 'admin' && req.body.owner !== undefined) {
        advertisement.owner = (req.body.owner && mongoose.Types.ObjectId.isValid(req.body.owner)) ? req.body.owner : null;
    }

    const stringFields = ['title', 'type', 'location', 'address', 'status'];
    stringFields.forEach((field) => {
        if (req.body[field] !== undefined) {
            advertisement[field] = req.body[field];
        }
    });
    if (req.body.description !== undefined) {
        advertisement.description = normalizeDescriptionHtml(req.body.description);
    }
    ['title', 'description', 'location', 'address'].forEach((field) => {
        if (req.body[`${field}Ar`] !== undefined) {
            const value = String(req.body[`${field}Ar`] || '').trim();
            advertisement[`${field}Ar`] = field === 'description' ? normalizeDescriptionHtml(value) : value;
        }
    });

    if (req.body.latitude !== undefined) {
        advertisement.latitude = (req.body.latitude !== '' && req.body.latitude !== null && !isNaN(Number(req.body.latitude))) ? Number(req.body.latitude) : null;
    }
    if (req.body.longitude !== undefined) {
        advertisement.longitude = (req.body.longitude !== '' && req.body.longitude !== null && !isNaN(Number(req.body.longitude))) ? Number(req.body.longitude) : null;
    }
    if (req.body.mapUrl !== undefined) {
        const nextMapUrl = normalizeMapUrl(req.body.mapUrl);
        if (nextMapUrl === null) {
            return next(new APIError('validation.invalidMapUrl', 400));
        }
        advertisement.mapUrl = nextMapUrl;
    }
    if (req.body.active !== undefined) advertisement.active = String(req.body.active) === 'true' || req.body.active === true;
    if (req.body.isFlashSale !== undefined) {
        advertisement.isFlashSale = req.body.isFlashSale === true || req.body.isFlashSale === 'true';
    }
    if (req.body.flashSaleCity !== undefined) {
        advertisement.flashSaleCity = mongoose.Types.ObjectId.isValid(req.body.flashSaleCity) ? req.body.flashSaleCity : null;
    }
    if (req.body.flashSaleRegion !== undefined) {
        advertisement.flashSaleRegion = mongoose.Types.ObjectId.isValid(req.body.flashSaleRegion) ? req.body.flashSaleRegion : null;
        if (advertisement.flashSaleRegion && !advertisement.flashSaleCity) {
            const flashRegion = await Region.findById(advertisement.flashSaleRegion);
            if (flashRegion?.city) advertisement.flashSaleCity = flashRegion.city;
        }
    }

    if (req.body.tickets !== undefined) {
        const incomingCurrency = req.body['pricing.currency'] || req.body.pricing?.currency || req.body.currency || 'USD';
        advertisement.tickets = await convertTicketsToUsd(normalizeTickets(req.body.tickets) || [], incomingCurrency);
        advertisement.markModified('tickets');
    }

    if (req.body.stay !== undefined) {
        const incomingCurrency = req.body['pricing.currency'] || req.body.pricing?.currency || req.body.currency || 'USD';
        const nextStay = await convertStayToUsd(normalizeStay(req.body.stay), incomingCurrency);
        if (nextStay) {
            const current = typeof advertisement.stay?.toObject === 'function'
                ? advertisement.stay.toObject()
                : (advertisement.stay || {});
            advertisement.stay = { ...current, ...nextStay };
            advertisement.markModified('stay');
        }
    }

    if (req.body.category !== undefined) {
        if (req.body.category && mongoose.Types.ObjectId.isValid(req.body.category)) {
            const catExists = await Category.findById(req.body.category);
            if (catExists) advertisement.category = catExists._id;
        } else if (!req.body.category) {
            advertisement.category = null;
        }
    }

    if (req.body.city !== undefined) {
        advertisement.city = mongoose.Types.ObjectId.isValid(req.body.city) ? req.body.city : null;
    }

    if (req.body.region !== undefined) {
        advertisement.region = mongoose.Types.ObjectId.isValid(req.body.region) ? req.body.region : null;
        if (advertisement.region && !advertisement.city) {
            const regDoc = await Region.findById(advertisement.region);
            if (regDoc && regDoc.city) {
                advertisement.city = regDoc.city;
            }
        }
    } else if (req.body.latitude !== undefined || req.body.longitude !== undefined) {
        const latToCheck = advertisement.latitude;
        const lngToCheck = advertisement.longitude;
        if (latToCheck !== null && lngToCheck !== null) {
            if (!advertisement.city) {
                const activeCities = await City.find({ active: true, 'points.2': { $exists: true } });
                const matchedCity = findRegionForCoordinates(latToCheck, lngToCheck, activeCities);
                if (matchedCity) advertisement.city = matchedCity._id;
            }
            const regFilter = { active: true, 'points.2': { $exists: true } };
            if (advertisement.city) regFilter.city = advertisement.city;
            const activeRegions = await Region.find(regFilter);
            const matchedRegion = findRegionForCoordinates(latToCheck, lngToCheck, activeRegions);
            if (matchedRegion) {
                advertisement.region = matchedRegion._id;
                if (!advertisement.city && matchedRegion.city) {
                    advertisement.city = matchedRegion.city;
                }
            }
        }
    }

    if (req.body.unitType !== undefined) {
        if (req.body.unitType && mongoose.Types.ObjectId.isValid(req.body.unitType)) {
            const utDoc = await UnitType.findById(req.body.unitType);
            if (utDoc) {
                advertisement.unitType = utDoc._id;
                advertisement.type = utDoc.slug || advertisement.type;
            }
        } else if (!req.body.unitType) {
            advertisement.unitType = null;
        }
    }

    if (req.body.attributes !== undefined) {
        let rawAttrs = {};
        if (typeof req.body.attributes === 'string') {
            try {
                rawAttrs = JSON.parse(req.body.attributes);
            } catch (_) {
                rawAttrs = {};
            }
        } else if (typeof req.body.attributes === 'object') {
            rawAttrs = req.body.attributes;
        }

        const targetUnitType = advertisement.unitType;
        const attrValidation = await validateAttributes(targetUnitType, {
            ...(advertisement.attributes || {}),
            ...rawAttrs,
        });

        if (!attrValidation.valid) {
            return FailResponse.badRequest(res, {
                message: 'Validation failed for unit attributes',
                errors: attrValidation.errors,
            });
        }

        advertisement.attributes = attrValidation.sanitized;
        advertisement.markModified('attributes');
    }

    const hasPricingUpdate = [
        'pricing',
        'pricing.basePrice',
        'pricing.discountType',
        'pricing.discountValue',
        'pricing.pricingUnit',
        'basePrice',
        'price',
        'discountType',
        'discountValue',
        'pricingUnit',
    ].some((key) => req.body[key] !== undefined);

    if (hasPricingUpdate) {
        const pricing = await convertPricingToUsd(buildPricingData({
            pricing: advertisement.pricing || {},
            ...req.body,
        }));
        advertisement.pricing = pricing;
        advertisement.price = pricing.finalPrice;
    }

    const uploadedMain = collectUploaded(req, ['image'], 'advertisements');
    const uploadedGallery = collectUploaded(req, ['images'], 'advertisements');
    const previousMain = imageKey(advertisement.image);
    const previousGallery = galleryWithoutMain(advertisement.images, previousMain);

    let nextMain = previousMain;
    if (uploadedMain[0]) {
        nextMain = uploadedMain[0];
    } else if (req.body.image !== undefined && String(req.body.image).trim() !== '') {
        nextMain = imageKey(req.body.image);
    }

    const galleryTouched = req.body.replaceImages === true
        || req.body.replaceImages === 'true'
        || req.body.gallery !== undefined
        || req.body.images !== undefined
        || uploadedGallery.length > 0;

    let nextGallery = galleryWithoutMain(previousGallery, nextMain);
    if (galleryTouched) {
        const keptGallery = parseImageList(req.body.gallery);
        const listedGallery = parseImageList(req.body.images);
        if (keptGallery !== null) {
            nextGallery = galleryWithoutMain([...keptGallery, ...uploadedGallery], nextMain);
        } else if (listedGallery !== null) {
            nextGallery = galleryWithoutMain([...listedGallery, ...uploadedGallery], nextMain);
        } else if (req.body.replaceImages === true || req.body.replaceImages === 'true') {
            nextGallery = galleryWithoutMain(uploadedGallery, nextMain);
        } else {
            nextGallery = galleryWithoutMain([...previousGallery, ...uploadedGallery], nextMain);
        }
    }

    if (nextGallery.length > GALLERY_MAX) {
        discardNewUploads([...uploadedGallery, ...uploadedMain]);
        return next(new APIError('errors.advertisementGalleryLimit', 400));
    }

    const removed = previousGallery.filter((img) => !nextGallery.includes(img) && img !== nextMain);
    if (previousMain && previousMain !== nextMain && !nextGallery.includes(previousMain)) {
        removed.push(previousMain);
    }
    removed.forEach((img) => deleteImageFile(img));

    advertisement.image = nextMain;
    advertisement.images = nextGallery;

    applyListingMediaFromRequest(advertisement, req, 'advertisements');

    await advertisement.save();

    const populated = await Advertisement.findById(advertisement._id)
        .populate('category', 'name nameAr image')
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr')
        .populate('unitType', 'name nameAr description descriptionAr slug icon pricingUnits defaultPricingUnit')
        .populate('owner', ownerPopulateFields(req));

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.advertisementUpdated') : 'Listing updated successfully.',
        data: { advertisement: await presentOne(populated, req) },
    });
};

exports.remove = async (req, res, next) => {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
        return next(new APIError('errors.invalidAdvertisementId', 400));
    }

    const advertisement = await Advertisement.findById(req.params.id);
    if (!advertisement) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    if (req.user && (req.user.role === 'owner' || req.user.role === 'advertiser')) {
        const ownerId = advertisement.owner?._id || advertisement.owner;
        if (String(ownerId) !== String(req.user._id)) {
            return next(new APIError('errors.adNotOwned', 403));
        }
    }

    const { purgeAdvertisements } = require('../purgeAdvertisement');
    await purgeAdvertisements([advertisement._id]);

    SuccessResponse.ok(res, {
        message: req.t ? req.t('messages.advertisementDeleted') : 'Listing deleted successfully.',
    });
};

exports.assignOwner = async (req, res, next) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return next(new APIError('errors.invalidAdvertisementId', 400));
    }

    const advertisement = await Advertisement.findById(id);
    if (!advertisement) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    let ownerUser = null;

    if (req.body.userId && mongoose.Types.ObjectId.isValid(req.body.userId)) {
        ownerUser = await User.findById(req.body.userId).setOptions({ includeInactive: true });
        if (!ownerUser) {
            return next(new APIError('errors.ownerNotFound', 404));
        }
        const contactError = applyOwnerContactEmail(ownerUser, req.body.contactEmail, { requiredIfMissing: true });
        if (contactError) return next(contactError);
        if (ownerUser.role !== 'admin' && ownerUser.role !== 'owner') {
            ownerUser.role = 'owner';
        }
        await ownerUser.save();
    } else if (req.body.email && req.body.password) {
        const email = req.body.email.toLowerCase().trim();
        ownerUser = await User.findOne({ email }).setOptions({ includeInactive: true });
        if (ownerUser) {
            const contactError = applyOwnerContactEmail(ownerUser, req.body.contactEmail, { requiredIfMissing: true });
            if (contactError) return next(contactError);
            ownerUser.role = 'owner';
            if (req.body.name) ownerUser.name = req.body.name.trim();
            if (req.body.phone) ownerUser.phone = req.body.phone.trim();
            if (req.body.password && req.body.password.length >= 8) {
                ownerUser.password = req.body.password;
            }
            ownerUser.active = true;
            await ownerUser.save();
        } else {
            const incomingContact = normalizeContactEmail(req.body.contactEmail);
            if (!incomingContact) {
                return next(new APIError('errors.missingFields', 400));
            }
            if (!isValidEmail(incomingContact)) {
                return next(new APIError('errors.invalidEmail', 400));
            }
            ownerUser = await User.create({
                name: req.body.name?.trim() || 'صاحب الإعلان',
                email,
                contactEmail: incomingContact,
                password: req.body.password,
                phone: req.body.phone?.trim() || null,
                role: 'owner',
                isEmailVerified: true,
                active: true,
            });
        }
    } else {
        return next(new APIError('errors.missingFields', 400));
    }

    advertisement.owner = ownerUser._id;
    await advertisement.save();

    const populated = await Advertisement.findById(advertisement._id)
        .populate('category', 'name nameAr image')
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr')
        .populate('unitType', 'name nameAr description descriptionAr slug icon pricingUnits defaultPricingUnit')
        .populate('owner', ownerPopulateFields(req));

    SuccessResponse.ok(res, {
        message: 'تم تعيين وربط حساب صاحب الإعلان بنجاح.',
        data: {
            advertisement: await presentOne(populated, req),
            owner: {
                id: ownerUser._id,
                name: ownerUser.name,
                email: ownerUser.email,
                contactEmail: ownerUser.contactEmail || null,
                phone: ownerUser.phone,
                role: ownerUser.role,
            },
        },
    });
};

exports.removeOwner = async (req, res, next) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return next(new APIError('errors.invalidAdvertisementId', 400));
    }

    const advertisement = await Advertisement.findById(id);
    if (!advertisement) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    advertisement.owner = null;
    await advertisement.save();

    SuccessResponse.ok(res, {
        message: 'تم إلغاء ربط صاحب الإعلان بنجاح.',
    });
};

exports.addImages = async (req, res, next) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        return next(new APIError('errors.invalidAdvertisementId', 400));
    }

    const advertisement = await Advertisement.findById(id);
    if (!advertisement) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    if (req.user && req.user.role !== 'admin') {
        const ownerId = advertisement.owner?._id || advertisement.owner;
        if (String(ownerId) !== String(req.user._id)) {
            return next(new APIError('errors.adNotOwned', 403));
        }
    }

    const uploadedGallery = collectUploaded(req, ['images', 'image'], 'advertisements');
    const linkedGallery = [
        ...(parseImageList(req.body.imageUrl) || []),
        ...(parseImageList(req.body.imageUrls) || []),
    ];
    const incoming = galleryWithoutMain([...uploadedGallery, ...linkedGallery], advertisement.image);

    if (incoming.length === 0) {
        discardNewUploads(uploadedGallery);
        return next(new APIError('validation.imageRequired', 400));
    }

    const existingGallery = galleryWithoutMain(advertisement.images, advertisement.image);
    const mergedGallery = galleryWithoutMain([...existingGallery, ...incoming], advertisement.image);

    if (mergedGallery.length > GALLERY_MAX) {
        discardNewUploads(uploadedGallery);
        return next(new APIError('errors.advertisementGalleryLimit', 400));
    }

    if (!imageKey(advertisement.image) && mergedGallery.length > 0) {
        advertisement.image = mergedGallery[0];
        advertisement.images = mergedGallery.slice(1);
    } else {
        advertisement.images = mergedGallery;
    }

    await advertisement.save();

    const populated = await Advertisement.findById(advertisement._id)
        .populate('category', 'name nameAr image')
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr')
        .populate('unitType', 'name nameAr description descriptionAr slug icon pricingUnits defaultPricingUnit')
        .populate('owner', ownerPopulateFields(req));

    SuccessResponse.ok(res, {
        message: 'تم إضافة الصور بنجاح.',
        data: { advertisement: await presentOne(populated, req) },
    });
};

exports.deleteImage = async (req, res, next) => {
    const { id } = req.params;
    const { image } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return next(new APIError('errors.invalidAdvertisementId', 400));
    }

    const advertisement = await Advertisement.findById(id);
    if (!advertisement) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    if (req.user && req.user.role !== 'admin') {
        const ownerId = advertisement.owner?._id || advertisement.owner;
        if (String(ownerId) !== String(req.user._id)) {
            return next(new APIError('errors.adNotOwned', 403));
        }
    }

    const relPath = imageKey(image);
    if (!relPath) {
        return next(new APIError('validation.imageRequired', 400));
    }

    const wasMain = imageKey(advertisement.image) === relPath;
    const gallery = galleryWithoutMain(advertisement.images, advertisement.image).filter((img) => img !== relPath);

    if (wasMain) advertisement.image = '';
    advertisement.images = gallery;

    const stillUsed = imageKey(advertisement.image) === relPath || gallery.includes(relPath);
    if (!stillUsed) deleteImageFile(relPath);

    await advertisement.save();

    const populated = await Advertisement.findById(advertisement._id)
        .populate('category', 'name nameAr image')
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr')
        .populate('unitType', 'name nameAr description descriptionAr slug icon pricingUnits defaultPricingUnit')
        .populate('owner', ownerPopulateFields(req));

    SuccessResponse.ok(res, {
        message: 'تم حذف الصورة بنجاح.',
        data: { advertisement: await presentOne(populated, req) },
    });
};

exports.setMainImage = async (req, res, next) => {
    const { id } = req.params;
    const { image } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return next(new APIError('errors.invalidAdvertisementId', 400));
    }

    const advertisement = await Advertisement.findById(id);
    if (!advertisement) {
        return next(new APIError('errors.advertisementNotFound', 404));
    }

    if (req.user && req.user.role !== 'admin') {
        const ownerId = advertisement.owner?._id || advertisement.owner;
        if (String(ownerId) !== String(req.user._id)) {
            return next(new APIError('errors.adNotOwned', 403));
        }
    }

    const relPath = imageKey(image);
    if (!relPath) {
        return next(new APIError('validation.imageRequired', 400));
    }

    const oldMain = imageKey(advertisement.image);
    let gallery = galleryWithoutMain(advertisement.images, oldMain).filter((img) => img !== relPath);
    if (oldMain && oldMain !== relPath) gallery.unshift(oldMain);

    const overflow = gallery.slice(GALLERY_MAX);
    overflow.forEach((img) => deleteImageFile(img));

    advertisement.image = relPath;
    advertisement.images = gallery.slice(0, GALLERY_MAX);

    await advertisement.save();

    const populated = await Advertisement.findById(advertisement._id)
        .populate('category', 'name nameAr image')
        .populate('city', 'name nameAr image')
        .populate('region', 'name nameAr')
        .populate('unitType', 'name nameAr description descriptionAr slug icon pricingUnits defaultPricingUnit')
        .populate('owner', ownerPopulateFields(req));

    SuccessResponse.ok(res, {
        message: 'تم تعيين الصورة الرئيسية بنجاح.',
        data: { advertisement: await presentOne(populated, req) },
    });
};

exports.presentOne = presentOne;
exports.deleteImageFile = deleteImageFile;
exports.formatAdvertisement = formatAdvertisement;
exports.attachDetailsHtml = attachDetailsHtml;
exports.validateAttributes = validateAttributes;
exports.buildPricingData = buildPricingData;
