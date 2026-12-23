const mongoose = require('mongoose');
const APIError = require('../../utils/apiError');
const { getImageUrl, getRelativeImagePath, deleteImageFile } = require('../../utils/imageUrl');

const SPACE_TYPES = ['bedroom', 'bathroom', 'kitchen', 'living', 'balcony', 'pool', 'view', 'dining', 'garden', 'other'];
const SPACE_MAX = 16;
const SPACE_IMAGE_MAX = 4;
const KITCHEN_TYPES = ['', 'full', 'kitchenette', 'open'];

const listingSpaceSchema = new mongoose.Schema({
    key: { type: String, trim: true, default: '' },
    type: { type: String, enum: SPACE_TYPES, default: 'other' },
    title: { type: String, trim: true, default: '' },
    titleAr: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    descriptionAr: { type: String, trim: true, default: '' },
    images: { type: [String], default: [] },
    private: { type: Boolean, default: true },
    kitchenType: { type: String, enum: KITCHEN_TYPES, default: '' },
}, { _id: false });

const amenityDetailsSchema = new mongoose.Schema({
    wifi: {
        enabled: { type: Boolean, default: false },
        networkName: { type: String, trim: true, default: '' },
        password: { type: String, default: '' },
        speed: { type: String, trim: true, default: '' },
    },
    parking: {
        enabled: { type: Boolean, default: false },
        spots: { type: Number, default: 0, min: 0 },
        notes: { type: String, trim: true, default: '' },
        notesAr: { type: String, trim: true, default: '' },
    },
    kitchen: {
        enabled: { type: Boolean, default: false },
        type: { type: String, enum: ['', 'full', 'kitchenette', 'open', 'none'], default: '' },
    },
}, { _id: false });

const parseJson = (value, fallback = null) => {
    if (value === undefined || value === null || value === '') return fallback;
    if (typeof value === 'object') return value;
    if (typeof value !== 'string') return fallback;
    try {
        return JSON.parse(value);
    } catch (_) {
        return fallback;
    }
};

const imageKey = (value) => {
    if (!value || typeof value !== 'string') return '';
    return getRelativeImagePath(value.trim());
};

const asBool = (value, fallback = false) => {
    if (value === undefined || value === null || value === '') return fallback;
    return value === true || value === 'true' || value === 1 || value === '1';
};

const collectUploaded = (req, fieldNames) => {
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
    return files;
};

const collectSpaceImagePaths = (spaces) => {
    const paths = [];
    (Array.isArray(spaces) ? spaces : []).forEach((space) => {
        (Array.isArray(space?.images) ? space.images : []).forEach((img) => {
            const key = imageKey(typeof img === 'string' ? img : '');
            if (key && !paths.includes(key)) paths.push(key);
        });
    });
    return paths;
};

const parseSpaces = (raw) => {
    const list = parseJson(raw, Array.isArray(raw) ? raw : []);
    if (!Array.isArray(list)) return [];
    if (list.length > SPACE_MAX) {
        throw new APIError('errors.listingSpacesLimit', 400);
    }

    return list.map((item, index) => {
        const source = item && typeof item === 'object' ? item : {};
        const type = SPACE_TYPES.includes(source.type) ? source.type : 'other';
        const key = String(source.key || `${type}-${index + 1}`).trim() || `${type}-${index + 1}`;
        const images = [];
        (Array.isArray(source.images) ? source.images : []).forEach((img) => {
            const path = imageKey(typeof img === 'string' ? img : '');
            if (!path || images.includes(path) || images.length >= SPACE_IMAGE_MAX) return;
            images.push(path);
        });
        return {
            key,
            type,
            title: String(source.title || '').trim(),
            titleAr: String(source.titleAr || '').trim(),
            description: String(source.description || '').trim(),
            descriptionAr: String(source.descriptionAr || '').trim(),
            images,
            private: asBool(source.private, true),
            kitchenType: KITCHEN_TYPES.includes(source.kitchenType) ? source.kitchenType : '',
        };
    });
};

const attachSpaceUploads = (spaces, req, folder) => {
    const uploadedFiles = collectUploaded(req, ['spaceImages']);
    const uploaded = uploadedFiles.map((file) => `${folder}/${file.filename}`);
    if (!uploaded.length) return spaces;

    const map = parseJson(req.body?.spaceImageMap, null);
    let cursor = 0;

    const pushToSpace = (space, path) => {
        if (!space || !path) return;
        if (space.images.length >= SPACE_IMAGE_MAX) {
            uploaded.forEach((img) => deleteImageFile(img));
            throw new APIError('errors.spaceImagesLimit', 400);
        }
        if (!space.images.includes(path)) space.images.push(path);
    };

    if (Array.isArray(map) && map.length) {
        map.forEach((entry) => {
            const count = Math.max(0, Number(entry?.count) || 0);
            const space = spaces.find((item) => item.key === entry?.key)
                || (Number.isInteger(entry?.index) ? spaces[entry.index] : null);
            for (let i = 0; i < count; i += 1) {
                const path = uploaded[cursor];
                cursor += 1;
                if (path) pushToSpace(space, path);
            }
        });
    } else if (spaces[0]) {
        uploaded.forEach((path) => pushToSpace(spaces[0], path));
    } else {
        uploaded.forEach((img) => deleteImageFile(img));
        throw new APIError('errors.listingSpacesRequired', 400);
    }

    uploaded.slice(cursor).forEach((path) => {
        if (spaces[0]) pushToSpace(spaces[0], path);
        else deleteImageFile(path);
    });

    return spaces;
};

const parseAmenityDetails = (raw, previous = {}) => {
    const input = parseJson(raw, raw && typeof raw === 'object' ? raw : {}) || {};
    const prev = previous && typeof previous === 'object' ? previous : {};
    const wifiIn = input.wifi && typeof input.wifi === 'object' ? input.wifi : {};
    const parkingIn = input.parking && typeof input.parking === 'object' ? input.parking : {};
    const kitchenIn = input.kitchen && typeof input.kitchen === 'object' ? input.kitchen : {};
    const prevWifi = prev.wifi || {};
    const prevParking = prev.parking || {};
    const prevKitchen = prev.kitchen || {};

    const wifiEnabled = wifiIn.enabled !== undefined ? asBool(wifiIn.enabled) : asBool(prevWifi.enabled);
    const parkingEnabled = parkingIn.enabled !== undefined ? asBool(parkingIn.enabled) : asBool(prevParking.enabled);
    const kitchenEnabled = kitchenIn.enabled !== undefined ? asBool(kitchenIn.enabled) : asBool(prevKitchen.enabled);

    return {
        wifi: {
            enabled: wifiEnabled,
            networkName: String(wifiIn.networkName !== undefined ? wifiIn.networkName : (prevWifi.networkName || '')).trim(),
            password: wifiIn.password !== undefined ? String(wifiIn.password) : String(prevWifi.password || ''),
            speed: String(wifiIn.speed !== undefined ? wifiIn.speed : (prevWifi.speed || '')).trim(),
        },
        parking: {
            enabled: parkingEnabled,
            spots: Math.max(0, Number(parkingIn.spots !== undefined ? parkingIn.spots : (prevParking.spots || 0)) || 0),
            notes: String(parkingIn.notes !== undefined ? parkingIn.notes : (prevParking.notes || '')).trim(),
            notesAr: String(parkingIn.notesAr !== undefined ? parkingIn.notesAr : (prevParking.notesAr || '')).trim(),
        },
        kitchen: {
            enabled: kitchenEnabled,
            type: ['full', 'kitchenette', 'open', 'none', ''].includes(kitchenIn.type)
                ? kitchenIn.type
                : (prevKitchen.type || ''),
        },
    };
};

const validateAmenityDetails = (details) => {
    const wifi = details?.wifi || {};
    if (!wifi.enabled) return;
    if (!String(wifi.networkName || '').trim()) {
        throw new APIError('validation.wifiNetworkRequired', 400);
    }
    if (!String(wifi.password || '').trim()) {
        throw new APIError('validation.wifiPasswordRequired', 400);
    }
};

const applyListingMediaFromRequest = (target, req, folder) => {
    if (!target || !req) return target;

    const previousSpaces = parseSpaces(target.spaces || []);
    const previousImages = collectSpaceImagePaths(previousSpaces);
    const spacesTouched = req.body?.spaces !== undefined || collectUploaded(req, ['spaceImages']).length > 0;

    if (spacesTouched) {
        let spaces = req.body?.spaces !== undefined ? parseSpaces(req.body.spaces) : previousSpaces;
        spaces = attachSpaceUploads(spaces, req, folder);
        target.spaces = spaces;
        if (typeof target.markModified === 'function') target.markModified('spaces');

        const nextImages = collectSpaceImagePaths(spaces);
        previousImages.forEach((img) => {
            if (img && !nextImages.includes(img)) deleteImageFile(img);
        });
    }

    if (req.body?.amenityDetails !== undefined) {
        target.amenityDetails = parseAmenityDetails(req.body.amenityDetails, target.amenityDetails);
        validateAmenityDetails(target.amenityDetails);
        if (typeof target.markModified === 'function') target.markModified('amenityDetails');
    }

    return target;
};

const presentSpaces = (spaces, locale = 'en') => {
    return (Array.isArray(spaces) ? spaces : []).map((space, index) => {
        const type = SPACE_TYPES.includes(space?.type) ? space.type : 'other';
        const images = (Array.isArray(space?.images) ? space.images : [])
            .map((img) => getImageUrl(imageKey(img) || img))
            .filter(Boolean)
            .slice(0, SPACE_IMAGE_MAX);
        const title = locale === 'ar'
            ? (space.titleAr || space.title || '')
            : (space.title || space.titleAr || '');
        const description = locale === 'ar'
            ? (space.descriptionAr || space.description || '')
            : (space.description || space.descriptionAr || '');
        return {
            key: space.key || `${type}-${index + 1}`,
            type,
            title,
            titleAr: space.titleAr || '',
            titleEn: space.title || '',
            description,
            descriptionAr: space.descriptionAr || '',
            descriptionEn: space.description || '',
            images,
            image: images[0] || '',
            private: space.private !== false,
            kitchenType: space.kitchenType || '',
            photoCount: images.length,
        };
    });
};

const presentAmenityDetails = (details, { secrets = false, locale = 'en' } = {}) => {
    const wifi = details?.wifi || {};
    const parking = details?.parking || {};
    const kitchen = details?.kitchen || {};
    const presented = {
        wifi: {
            enabled: Boolean(wifi.enabled),
            available: Boolean(wifi.enabled),
            speed: wifi.speed || '',
        },
        parking: {
            enabled: Boolean(parking.enabled),
            spots: Number(parking.spots) || 0,
            notes: locale === 'ar' ? (parking.notesAr || parking.notes || '') : (parking.notes || parking.notesAr || ''),
            notesAr: parking.notesAr || '',
            notesEn: parking.notes || '',
        },
        kitchen: {
            enabled: Boolean(kitchen.enabled),
            type: kitchen.type || '',
        },
    };

    if (secrets && wifi.enabled) {
        presented.wifi.networkName = wifi.networkName || '';
        presented.wifi.password = wifi.password || '';
    }

    return presented;
};

const photoCompleteness = (spaces) => {
    const list = Array.isArray(spaces) ? spaces : [];
    const missing = list.filter((space) => !Array.isArray(space?.images) || space.images.length === 0)
        .map((space) => space.key || space.type);
    return {
        total: list.length,
        withPhotos: list.length - missing.length,
        missing,
        complete: list.length > 0 && missing.length === 0,
    };
};

const canSeeListingSecrets = (req, ownerId) => {
    const user = req?.user;
    if (!user) return false;
    if (user.role === 'admin') return true;
    if (!['owner', 'advertiser'].includes(user.role)) return false;
    if (!ownerId) return false;
    const owner = ownerId._id || ownerId.id || ownerId;
    return String(owner) === String(user._id);
};

const guestAccessFromStay = (listing, room, locale = 'en') => {
    const roomWifi = room?.amenityDetails?.wifi;
    const listingWifi = listing?.amenityDetails?.wifi;
    const wifi = (roomWifi?.enabled ? roomWifi : listingWifi) || {};
    if (!wifi.enabled) return { wifi: { available: false } };
    return {
        wifi: {
            available: true,
            networkName: wifi.networkName || '',
            password: wifi.password || '',
            speed: wifi.speed || '',
        },
        parking: presentAmenityDetails(room?.amenityDetails?.parking?.enabled ? room.amenityDetails : listing?.amenityDetails, { locale }).parking,
    };
};

const deleteSpaceImages = (doc) => {
    collectSpaceImagePaths(doc?.spaces).forEach((img) => deleteImageFile(img));
};

const listingMediaFields = {
    listingSpaceSchema,
    amenityDetailsSchema,
};

module.exports = {
    SPACE_TYPES,
    SPACE_MAX,
    SPACE_IMAGE_MAX,
    listingSpaceSchema,
    amenityDetailsSchema,
    listingMediaFields,
    parseSpaces,
    parseAmenityDetails,
    applyListingMediaFromRequest,
    presentSpaces,
    presentAmenityDetails,
    photoCompleteness,
    canSeeListingSecrets,
    guestAccessFromStay,
    collectSpaceImagePaths,
    deleteSpaceImages,
    validateAmenityDetails,
};
