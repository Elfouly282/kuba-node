const path = require('path');
const fs = require('fs');
const https = require('https');
const dns = require('dns');
const dotenv = require('dotenv');

try {
    dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (_) {}

dotenv.config({ path: path.join(__dirname, '..', '.env') });
dotenv.config({ path: path.join(__dirname, '..', 'config.env') });

const mongoose = require('mongoose');
const Category = require('../src/features/categories/models/categoryModel');
const City = require('../src/features/cities/models/cityModel');
const Region = require('../src/features/regions/models/regionModel');
const UnitType = require('../src/features/unit-types/models/unitTypeModel');
const UnitTypeAttribute = require('../src/features/unit-types/models/unitTypeAttributeModel');
const Advertisement = require('../src/features/advertisements/models/advertisementModel');
const { ensureDefaultSections } = require('../src/features/sections/sectionService');
const { getUploadsSubdir } = require('../src/config/uploadsPath');

const CAIRO_ID_HINT = 'Cairo';

const PARK_PHOTO = 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1600&q=80';

const IMAGES = {
    category: PARK_PHOTO,
    cover: PARK_PHOTO,
    gallery: [PARK_PHOTO, PARK_PHOTO, PARK_PHOTO, PARK_PHOTO, PARK_PHOTO],
    tickets: {
        adult: PARK_PHOTO,
        child: PARK_PHOTO,
        family: PARK_PHOTO,
        vip: PARK_PHOTO,
    },
};

const download = (url, dest) => new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    const request = (current) => {
        https.get(current, (res) => {
            if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                res.resume();
                request(res.headers.location);
                return;
            }
            if (res.statusCode !== 200) {
                file.close();
                fs.rmSync(dest, { force: true });
                reject(new Error(`Download failed ${res.statusCode} for ${current}`));
                return;
            }
            res.pipe(file);
            file.on('finish', () => file.close(() => resolve(dest)));
        }).on('error', (err) => {
            file.close();
            fs.rmSync(dest, { force: true });
            reject(err);
        });
    };
    request(url);
});

const saveRemoteImage = async (url, folder, filename) => {
    const dir = getUploadsSubdir(folder);
    const dest = path.join(dir, filename);
    if (!fs.existsSync(dest) || fs.statSync(dest).size < 1000) {
        await download(url, dest);
    }
    return `${folder}/${filename}`;
};

const upsertAttribute = async (unitTypeId, attr) => {
    const existing = await UnitTypeAttribute.findOne({ unitType: unitTypeId, key: attr.key });
    if (existing) {
        Object.assign(existing, attr, { unitType: unitTypeId, active: true });
        await existing.save();
        return existing;
    }
    return UnitTypeAttribute.create({ ...attr, unitType: unitTypeId, active: true });
};

const seed = async () => {
    const uri = process.env.DB_URI || 'mongodb://127.0.0.1:27017/kuba';
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 12000 });

    const cairo = await City.findOne({
        $or: [{ name: CAIRO_ID_HINT }, { nameAr: 'القاهره' }, { nameAr: 'القاهرة' }],
    });
    if (!cairo) throw new Error('Cairo city was not found.');

    const { trips } = await ensureDefaultSections();
    const categoryImage = await saveRemoteImage(IMAGES.category, 'categories', 'theme-parks.jpg');

    let category = await Category.findOne({
        $or: [{ name: 'Theme Parks' }, { nameAr: 'مدن ملاهي' }],
    });
    if (!category) {
        category = await Category.create({
            name: 'Theme Parks',
            nameAr: 'مدن ملاهي',
            image: categoryImage,
            section: trips._id,
            active: true,
        });
    } else {
        category.name = 'Theme Parks';
        category.nameAr = 'مدن ملاهي';
        category.image = categoryImage;
        category.section = trips._id;
        category.active = true;
        await category.save();
    }

    let unitType = await UnitType.findOne({ slug: 'theme_park' });
    if (!unitType) {
        unitType = await UnitType.create({
            name: 'Theme Park',
            nameAr: 'مدينة ملاهي',
            slug: 'theme_park',
            description: 'Ticketed attractions and amusement parks with day passes, family offers, and extras.',
            descriptionAr: 'مدن ملاهي وأماكن ترفيهية بتذاكر يوم كامل وعروض عائلية وإضافات.',
            icon: 'fa-ticket',
            categories: [category._id],
            pricingUnits: ['per_ticket'],
            defaultPricingUnit: 'per_ticket',
            order: 12,
            active: true,
        });
    } else {
        unitType.categories = [category._id];
        unitType.pricingUnits = ['per_ticket'];
        unitType.defaultPricingUnit = 'per_ticket';
        unitType.active = true;
        await unitType.save();
    }

    const attributes = [
        { name: 'Opening Hours', nameAr: 'مواعيد العمل', key: 'opening_hours', dataType: 'string', required: true, showInFilters: false, showInDetails: true, order: 1 },
        { name: 'Rides Count', nameAr: 'عدد الألعاب', key: 'rides_count', dataType: 'number', required: false, showInFilters: true, showInDetails: true, order: 2, unit: 'لعبة', unitAr: 'لعبة' },
        { name: 'Minimum Height', nameAr: 'الحد الأدنى للطول', key: 'min_height', dataType: 'string', required: false, showInFilters: false, showInDetails: true, order: 3 },
        { name: 'Family Friendly', nameAr: 'مناسب للعائلات', key: 'family_friendly', dataType: 'boolean', required: false, showInFilters: true, showInDetails: true, order: 4 },
        { name: 'Park Zones', nameAr: 'مناطق المدينة', key: 'park_zones', dataType: 'multi_select', options: ['Roller Coasters', 'Water Park', 'Kids Village', 'Live Shows', 'Arcade'], optionsAr: ['الأفعوانيات', 'الألعاب المائية', 'قرية الأطفال', 'العروض الحية', 'صالة الألعاب'], required: false, showInFilters: true, showInDetails: true, order: 5 },
    ];
    for (const attr of attributes) {
        await upsertAttribute(unitType._id, attr);
    }

    let region = await Region.findOne({
        city: cairo._id,
        $or: [{ name: '6th of October' }, { nameAr: 'السادس من أكتوبر' }],
    });
    if (!region) {
        region = await Region.create({
            name: '6th of October',
            nameAr: 'السادس من أكتوبر',
            city: cairo._id,
            active: true,
            order: 1,
            center: { latitude: 29.9668, longitude: 30.9326 },
        });
    }

    const cover = await saveRemoteImage(IMAGES.cover, 'advertisements', 'dream-park-cover.jpg');
    const gallery = [];
    for (let i = 0; i < IMAGES.gallery.length; i += 1) {
        gallery.push(await saveRemoteImage(IMAGES.gallery[i], 'advertisements', `dream-park-${i + 1}.jpg`));
    }
    const ticketImages = {
        adult: await saveRemoteImage(IMAGES.tickets.adult, 'advertisements', 'dream-park-ticket-adult.jpg'),
        child: await saveRemoteImage(IMAGES.tickets.child, 'advertisements', 'dream-park-ticket-child.jpg'),
        family: await saveRemoteImage(IMAGES.tickets.family, 'advertisements', 'dream-park-ticket-family.jpg'),
        vip: await saveRemoteImage(IMAGES.tickets.vip, 'advertisements', 'dream-park-ticket-vip.jpg'),
    };

    const listingPayload = {
        title: 'Dream Park Cairo',
        titleAr: 'دريم بارك القاهرة',
        description: '<p>Choose a visit day, then a ticket: Silver, Silver Combo, Golden, or Family. Children under 3 enter free. Paid rides and Dream Zoo are optional extras.</p>',
        descriptionAr: '<p>اختار يوم الزيارة، بعدين نوع التذكرة: سيلفر أو سيلفر كومبو أو جولدن أو فاميلي. الأطفال أقل من 3 سنين دخولهم مجاني. الألعاب المدفوعة ودريم زوو إضافات اختيارية.</p>',
        type: 'theme_park',
        unitType: unitType._id,
        category: category._id,
        city: cairo._id,
        region: region._id,
        location: 'Dream Park, 6th of October, Cairo',
        locationAr: 'دريم بارك، السادس من أكتوبر، القاهرة',
        address: 'Wahat Road, 6th of October City',
        addressAr: 'طريق الواحات، مدينة السادس من أكتوبر',
        latitude: 29.9668,
        longitude: 30.9326,
        image: cover,
        images: gallery,
        status: 'published',
        active: true,
        isFlashSale: true,
        attributes: {
            opening_hours: 'السبت–الخميس 10 ص–7 م، الجمعة حتى 9 م',
            rides_count: 45,
            min_height: 'Some rides require 120 cm',
            family_friendly: true,
            park_zones: ['Roller Coasters', 'Water Park', 'Kids Village', 'Live Shows', 'Arcade'],
        },
        pricing: {
            basePrice: 8,
            discountType: 'percentage',
            discountValue: 15,
            finalPrice: 6.8,
            currency: 'USD',
            pricingUnit: 'per_ticket',
            minDuration: 1,
        },
        tickets: [
            {
                title: 'Silver Ticket',
                titleAr: 'تذكرة سيلفر',
                description: 'Park entry and unlimited free rides. Paid rides are extra. About 300 EGP.',
                descriptionAr: 'دخول المدينة والألعاب المجانية عدد غير محدود. الألعاب المدفوعة برسوم إضافية.',
                image: ticketImages.adult,
                audience: 'adult',
                basePrice: 5.57,
                discountType: 'none',
                discountValue: 0,
                maxPerBooking: 10,
                minAge: 3,
                includes: ['Park entry', 'Unlimited free rides'],
                includesAr: ['دخول المدينة', 'ألعاب مجانية بدون حد'],
                order: 1,
            },
            {
                title: 'Silver Combo',
                titleAr: 'سيلفر كومبو',
                description: 'Silver ticket plus a meal combo. About 390 EGP.',
                descriptionAr: 'نفس تذكرة السيلفر ومعاها وجبة كومبو.',
                image: ticketImages.child,
                audience: 'adult',
                basePrice: 7.24,
                discountType: 'none',
                discountValue: 0,
                maxPerBooking: 10,
                minAge: 3,
                includes: ['Silver ticket', 'Meal combo'],
                includesAr: ['تذكرة سيلفر', 'وجبة كومبو'],
                order: 2,
            },
            {
                title: 'Golden Ticket',
                titleAr: 'تذكرة جولدن',
                description: 'Free rides plus two 50 EGP ride coupons and one 100 EGP ride. About 450 EGP.',
                descriptionAr: 'الألعاب المجانية + كوبونين ألعاب بـ 50 جنيه وكوبون لعبة بـ 100 جنيه.',
                image: ticketImages.vip,
                audience: 'vip',
                basePrice: 8.35,
                discountType: 'none',
                discountValue: 0,
                maxPerBooking: 10,
                minAge: 3,
                includes: ['Free rides', 'Two 50 EGP ride coupons', 'One 100 EGP ride coupon'],
                includesAr: ['ألعاب مجانية', 'كوبونين ألعاب 50 جنيه', 'كوبون لعبة 100 جنيه'],
                order: 3,
            },
            {
                title: 'Family Ticket',
                titleAr: 'تذكرة فاميلي',
                description: 'Two adults and two children under 10, unlimited free rides. About 1,100 EGP instead of 1,200.',
                descriptionAr: 'أب وأم وطفلين أقل من 10 سنين، ودخول الألعاب المجانية بدون حد.',
                image: ticketImages.family,
                audience: 'family',
                basePrice: 22.27,
                discountType: 'fixed',
                discountValue: 1.86,
                maxPerBooking: 4,
                includes: ['2 adults', '2 children under 10', 'Unlimited free rides'],
                includesAr: ['فردين كبار', 'طفلين أقل من 10 سنين', 'ألعاب مجانية بدون حد'],
                order: 4,
            },
        ],
        stay: {
            checkInTime: '10:00',
            checkOutTime: '19:00',
            freeCancellationDays: 1,
            taxPercent: 0,
            serviceFeePercent: 0,
            addOns: [
                {
                    title: 'Dream Zoo',
                    titleAr: 'دخول دريم زوو',
                    description: 'Zoo entry, about 50 EGP per person.',
                    descriptionAr: 'دخول حديقة الحيوان، حوالي 50 جنيه للفرد.',
                    price: 0.93,
                    category: 'extra',
                },
                {
                    title: 'Paid Ride',
                    titleAr: 'لعبة مدفوعة',
                    description: 'One paid ride such as the rocket or tornado, about 50 EGP.',
                    descriptionAr: 'لعبة واحدة من الألعاب المدفوعة زي الصاروخ أو التورنيدو، حوالي 50 جنيه.',
                    price: 0.93,
                    category: 'extra',
                },
                {
                    title: 'Car Race',
                    titleAr: 'سباق السيارات',
                    description: 'Car race ride, about 100 EGP.',
                    descriptionAr: 'لعبة سباق السيارات، حوالي 100 جنيه.',
                    price: 1.86,
                    category: 'extra',
                },
            ],
        },
        spaces: [
            {
                key: 'coasters',
                type: 'other',
                title: 'Roller Coasters',
                titleAr: 'الأفعوانيات',
                description: 'High-speed coasters for teens and adults.',
                descriptionAr: 'أفعوانيات سريعة للمراهقين والكبار.',
                images: [gallery[0]],
                private: false,
            },
            {
                key: 'water',
                type: 'pool',
                title: 'Water Zone',
                titleAr: 'المنطقة المائية',
                description: 'Slides and splash rides in the water park area.',
                descriptionAr: 'زلاقات وألعاب مائية في منطقة الأكوا بارك.',
                images: [gallery[1]],
                private: false,
            },
            {
                key: 'kids',
                type: 'other',
                title: 'Kids Village',
                titleAr: 'قرية الأطفال',
                description: 'Gentle rides and play areas for younger children.',
                descriptionAr: 'ألعاب هادية ومناطق لعب للأطفال الأصغر.',
                images: [gallery[2]],
                private: false,
            },
        ],
        amenityDetails: {
            parking: {
                enabled: true,
                spots: 800,
                notes: 'Paid parking is available at the main gate.',
                notesAr: 'الباركينج المدفوع متاح عند البوابة الرئيسية.',
            },
        },
    };

    let listing = await Advertisement.findOne({
        $or: [{ title: 'Dream Park Cairo' }, { titleAr: 'دريم بارك القاهرة' }],
    });
    if (!listing) {
        listing = await Advertisement.create(listingPayload);
    } else {
        Object.assign(listing, listingPayload);
        listing.markModified('tickets');
        listing.markModified('stay');
        listing.markModified('spaces');
        listing.markModified('attributes');
        listing.markModified('amenityDetails');
        await listing.save();
    }

    console.log(JSON.stringify({
        cityId: String(cairo._id),
        categoryId: String(category._id),
        unitTypeId: String(unitType._id),
        regionId: String(region._id),
        advertisementId: String(listing._id),
        tickets: (listing.tickets || []).map((ticket) => ({
            id: String(ticket._id),
            title: ticket.title,
            finalPrice: ticket.finalPrice,
        })),
        bookingHint: {
            mode: 'ticket',
            check: `/api/v1/bookings/check?advertisement=${listing._id}&date=2027-01-15&tickets=${listing.tickets[0]._id}:2,${listing.tickets[1]._id}:1`,
        },
    }, null, 2));

    await mongoose.disconnect();
};

seed().catch(async (err) => {
    console.error(err);
    try { await mongoose.disconnect(); } catch (_) {}
    process.exit(1);
});
