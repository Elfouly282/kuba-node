const LINK_TYPES = ['advertisement', 'page', 'none'];

const TARGET_PAGES = [
    { key: 'all_services', name: 'All Services', nameAr: 'كل الخدمات' },
    { key: 'explore', name: 'Explore', nameAr: 'استكشف' },
    { key: 'home', name: 'Home', nameAr: 'الرئيسية' },
    { key: 'search', name: 'Search', nameAr: 'البحث' },
    { key: 'flash_sale', name: 'Flash Sale', nameAr: 'عروض الفلاش' },
    { key: 'wishlist', name: 'Wishlist', nameAr: 'المفضلة' },
    { key: 'bookings', name: 'My Bookings', nameAr: 'حجوزاتي' },
    { key: 'profile', name: 'Profile', nameAr: 'الحساب' },
];

const TARGET_PAGE_KEYS = TARGET_PAGES.map((page) => page.key);

const normalizeText = (value) => (value == null ? '' : String(value).trim());

const normalizeLinkType = (value) => normalizeText(value).toLowerCase();

const normalizeTargetPage = (value) => normalizeText(value).toLowerCase().replace(/[\s-]+/g, '_');

const advertisementIdOf = (value) => {
    if (!value) return '';
    if (typeof value === 'object') return String(value._id || value.id || '');
    return String(value);
};

const resolveStoredLinkType = (doc = {}) => {
    const stored = normalizeLinkType(doc.linkType);
    if (LINK_TYPES.includes(stored)) return stored;
    return advertisementIdOf(doc.advertisementId) ? 'advertisement' : 'none';
};

const formatBannerLink = (doc = {}) => {
    const advertisementId = advertisementIdOf(doc.advertisementId);
    const linkType = resolveStoredLinkType(doc);
    return {
        linkType,
        advertisementId: linkType === 'advertisement' ? advertisementId : '',
        targetPage: linkType === 'page' ? (normalizeTargetPage(doc.targetPage) || null) : null,
        clickable: linkType !== 'none',
    };
};

const inferRequestedLinkType = (body = {}, fallback = '') => {
    const requested = normalizeLinkType(body.linkType);
    if (requested) return requested;
    if (normalizeTargetPage(body.targetPage || body.page)) return 'page';
    if (normalizeText(body.advertisementId)) return 'advertisement';
    return fallback;
};

const hasLinkFields = (body = {}) => (
    body.linkType !== undefined
    || body.advertisementId !== undefined
    || body.targetPage !== undefined
    || body.page !== undefined
);

const requestedTargetPage = (body = {}) => normalizeTargetPage(body.targetPage || body.page);

const resolveBannerLinkInput = (body = {}, current = null) => {
    const fallback = current ? resolveStoredLinkType(current) : 'advertisement';
    const linkType = inferRequestedLinkType(body, fallback);

    if (!LINK_TYPES.includes(linkType)) {
        return { errorKey: 'errors.invalidBannerLinkType', status: 400 };
    }

    if (linkType === 'advertisement') {
        const advertisementId = body.advertisementId !== undefined
            ? normalizeText(body.advertisementId)
            : advertisementIdOf(current?.advertisementId);
        if (!advertisementId) {
            return { errorKey: 'validation.advertisementRequired', status: 400 };
        }
        return {
            fields: {
                linkType,
                advertisementId,
                targetPage: null,
            },
        };
    }

    if (linkType === 'page') {
        const targetPage = (body.targetPage !== undefined || body.page !== undefined)
            ? requestedTargetPage(body)
            : normalizeTargetPage(current?.targetPage);
        if (!targetPage) {
            return { errorKey: 'validation.bannerPageRequired', status: 400 };
        }
        if (!TARGET_PAGE_KEYS.includes(targetPage)) {
            return { errorKey: 'errors.invalidBannerPage', status: 400 };
        }
        return {
            fields: {
                linkType,
                advertisementId: null,
                targetPage,
            },
        };
    }

    return {
        fields: {
            linkType: 'none',
            advertisementId: null,
            targetPage: null,
        },
    };
};

module.exports = {
    LINK_TYPES,
    TARGET_PAGES,
    TARGET_PAGE_KEYS,
    normalizeLinkType,
    normalizeTargetPage,
    advertisementIdOf,
    resolveStoredLinkType,
    formatBannerLink,
    inferRequestedLinkType,
    hasLinkFields,
    requestedTargetPage,
    resolveBannerLinkInput,
};
