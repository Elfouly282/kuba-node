const Category = require('../categories/models/categoryModel');
const Section = require('./models/sectionModel');

const DEFAULT_SECTIONS = [
    {
        key: 'stay',
        name: 'Stay & Accommodation',
        nameAr: 'السكن والإقامة',
        order: 1,
    },
    {
        key: 'trips',
        name: 'Entertainment & Trips',
        nameAr: 'الترفيه والرحلات',
        order: 2,
    },
];

const TRIP_KEYWORDS = [
    'yacht',
    'yachts',
    'golf',
    'trip',
    'trips',
    'boat',
    'boats',
    'activity',
    'activities',
    'entertainment',
    'يخت',
    'يخوت',
    'جولف',
    'رحلة',
    'رحلات',
    'نشاط',
    'أنشطة',
    'انشطة',
    'ترفيه',
    'بحرية',
    'قارب',
    'قوارب',
    'تنقل',
    'park',
    'parks',
    'amusement',
    'theme',
    'ticket',
    'tickets',
    'ملاهي',
    'ملاهى',
    'تذاكر',
    'دريم',
];

const textOf = (category) => `${category?.name || ''} ${category?.nameAr || ''}`.toLowerCase();

const isTripCategory = (category) => TRIP_KEYWORDS.some((keyword) => textOf(category).includes(keyword));

const findOrCreateDefaultSection = async (preset) => {
    const existing = await Section.findOne({
        $or: [{ name: preset.name }, { nameAr: preset.nameAr }],
    });
    if (existing) return existing;
    return Section.create({
        name: preset.name,
        nameAr: preset.nameAr,
        order: preset.order,
        active: true,
    });
};

const ensureDefaultSections = async () => {
    const stay = await findOrCreateDefaultSection(DEFAULT_SECTIONS[0]);
    const trips = await findOrCreateDefaultSection(DEFAULT_SECTIONS[1]);

    const unassigned = await Category.find({
        $or: [{ section: null }, { section: { $exists: false } }],
    });

    if (unassigned.length) {
        await Promise.all(
            unassigned.map((category) => {
                category.section = isTripCategory(category) ? trips._id : stay._id;
                return category.save();
            })
        );
    }

    return { stay, trips };
};

const sectionIdOf = (value) => {
    if (!value) return '';
    if (typeof value === 'object') return String(value._id || value.id || '');
    return String(value);
};

module.exports = {
    DEFAULT_SECTIONS,
    ensureDefaultSections,
    isTripCategory,
    sectionIdOf,
};
