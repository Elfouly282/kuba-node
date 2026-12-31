const mongoose = require('mongoose');
const User = require('../../../../src/features/auth/models/userModel');
const OnboardingScreen = require('../../../../src/features/onboarding/models/onboardingScreenModel');
const Category = require('../../../../src/features/categories/models/categoryModel');
const Banner = require('../../../../src/features/banners/models/bannerModel');
const Country = require('../../../../src/features/countries/models/countryModel');
const City = require('../../../../src/features/cities/models/cityModel');
const Region = require('../../../../src/features/regions/models/regionModel');
const Advertisement = require('../../../../src/features/advertisements/models/advertisementModel');
const UnitType = require('../../../../src/features/unit-types/models/unitTypeModel');
const Booking = require('../../../../src/features/bookings/models/bookingModel');
const { countFlashSales } = require('../../../../src/features/flashsale/controllers/flashsaleController');
const { deleteUserData } = require('../../../../src/features/auth/controllers/authController');
const APIError = require('../../../utils/apiError');
const bcrypt = require('bcrypt');

exports.getAllUsers = async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(200).json({
                status: 'success',
                results: 0,
                total: 0,
                totalPages: 1,
                currentPage: 1,
                data: { users: [] },
                dbConnected: false,
            });
        }

        const page = parseInt(req.query.page, 10) || 1;
        const unbounded = req.query.limit === '0' || req.query.limit === 'all';
        const parsedLimit = parseInt(req.query.limit, 10);
        const limit = unbounded ? 0 : (Number.isFinite(parsedLimit) && parsedLimit > 0 ? parsedLimit : 50);
        const skip = unbounded ? 0 : (page - 1) * limit;

        const queryObj = {};

        if (req.query.search) {
            const regex = new RegExp(req.query.search.trim(), 'i');
            queryObj.$or = [{ name: regex }, { email: regex }, { contactEmail: regex }, { phone: regex }];
        }

        if (req.query.role) {
            queryObj.role = req.query.role;
        }

        if (req.query.provider) {
            queryObj.provider = req.query.provider;
        }

        if (req.query.isEmailVerified !== undefined && req.query.isEmailVerified !== '') {
            queryObj.isEmailVerified = req.query.isEmailVerified === 'true';
        }

        if (req.query.active !== undefined && req.query.active !== '') {
            queryObj.active = req.query.active === 'true';
        }

        const total = await User.countDocuments(queryObj);
        let usersQuery = User.find(queryObj)
            .populate('region', 'name nameAr')
            .select('+active')
            .sort({ createdAt: -1 });
        if (!unbounded) usersQuery = usersQuery.skip(skip).limit(limit);
        const users = await usersQuery;

        res.status(200).json({
            status: 'success',
            results: users.length,
            total,
            totalPages: unbounded ? 1 : (Math.ceil(total / limit) || 1),
            currentPage: page,
            data: { users },
        });
    } catch (err) {
        next(err);
    }
};

exports.getUserStats = async (_req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(200).json({
                status: 'success',
                data: {
                    totalUsers: 0,
                    activeUsers: 0,
                    inactiveUsers: 0,
                    verifiedUsers: 0,
                    googleUsers: 0,
                    appleUsers: 0,
                    localUsers: 0,
                    totalOnboarding: 0,
                    totalCategories: 0,
                    totalBanners: 0,
                    totalFlashSale: 0,
                    totalCountries: 0,
                    totalCities: 0,
                    totalRegions: 0,
                    totalAdvertisements: 0,
                    totalUnitTypes: 0,
                    totalBookings: 0,
                    recentUsers: [],
                    serverTime: new Date().toISOString(),
                    environment: process.env.NODE_ENV || 'development',
                    dbConnected: false,
                },
            });
        }

        const [
            totalUsers,
            activeUsers,
            inactiveUsers,
            verifiedUsers,
            googleUsers,
            appleUsers,
            localUsers,
            totalOnboarding,
            totalCategories,
            totalBanners,
            totalFlashSale,
            totalCountries,
            totalCities,
            totalRegions,
            totalAdvertisements,
            totalUnitTypes,
            totalBookings,
            recentUsers,
        ] = await Promise.all([
            User.countDocuments().setOptions({ includeInactive: true }),
            User.countDocuments({ active: { $ne: false } }).setOptions({ includeInactive: true }),
            User.countDocuments({ active: false }).setOptions({ includeInactive: true }),
            User.countDocuments({ isEmailVerified: true }).setOptions({ includeInactive: true }),
            User.countDocuments({ provider: 'google' }).setOptions({ includeInactive: true }),
            User.countDocuments({ provider: 'apple' }).setOptions({ includeInactive: true }),
            User.countDocuments({ provider: 'local' }).setOptions({ includeInactive: true }),
            OnboardingScreen.countDocuments().setOptions({ includeInactive: true }),
            Category.countDocuments(),
            Banner.countDocuments(),
            countFlashSales(),
            Country.countDocuments(),
            City.countDocuments(),
            Region.countDocuments(),
            Advertisement.countDocuments(),
            UnitType.countDocuments(),
            Booking.countDocuments(),
            User.find()
                .setOptions({ includeInactive: true })
                .populate('region', 'name nameAr')
                .select('+active')
                .sort({ createdAt: -1 })
                .limit(5),
        ]);

        // Monthly user registrations (last 6 months)
        const monthNamesAr = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
        const months = [];
        const now = new Date();
        for (let i = 5; i >= 0; i--) {
            const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
            months.push({
                year: d.getFullYear(),
                month: d.getMonth() + 1,
                label: monthNamesAr[d.getMonth()],
                count: 0,
            });
        }

        const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);
        let adsByRegion = [];
        let adsByCategory = [];
        let bookingsByStatus = [];

        try {
            const monthlyUsersAgg = await User.aggregate([
                { $match: { createdAt: { $gte: sixMonthsAgo } } },
                {
                    $group: {
                        _id: {
                            year: { $year: '$createdAt' },
                            month: { $month: '$createdAt' },
                        },
                        count: { $sum: 1 },
                    },
                },
            ]);

            monthlyUsersAgg.forEach((item) => {
                const m = months.find((x) => x.year === item._id.year && x.month === item._id.month);
                if (m) m.count = item.count;
            });
        } catch (_) {}

        try {
            adsByRegion = await Advertisement.aggregate([
                {
                    $lookup: {
                        from: 'regions',
                        localField: 'region',
                        foreignField: '_id',
                        as: 'regionDoc',
                    },
                },
                { $unwind: { path: '$regionDoc', preserveNullAndEmptyArrays: true } },
                {
                    $group: {
                        _id: { $ifNull: ['$regionDoc.name', 'أخرى'] },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { count: -1 } },
                { $limit: 6 },
            ]);
        } catch (_) {}

        try {
            adsByCategory = await Advertisement.aggregate([
                {
                    $lookup: {
                        from: 'categories',
                        localField: 'category',
                        foreignField: '_id',
                        as: 'catDoc',
                    },
                },
                { $unwind: { path: '$catDoc', preserveNullAndEmptyArrays: true } },
                {
                    $group: {
                        _id: { $ifNull: ['$catDoc.name', 'غير مصنف'] },
                        count: { $sum: 1 },
                    },
                },
                { $sort: { count: -1 } },
                { $limit: 6 },
            ]);
        } catch (_) {}

        try {
            bookingsByStatus = await Booking.aggregate([
                {
                    $group: {
                        _id: '$status',
                        count: { $sum: 1 },
                    },
                },
            ]);
        } catch (_) {}

        res.status(200).json({
            status: 'success',
            data: {
                totalUsers,
                activeUsers,
                inactiveUsers,
                verifiedUsers,
                googleUsers,
                appleUsers,
                localUsers,
                totalOnboarding,
                totalCategories,
                totalBanners,
                totalFlashSale: totalFlashSale || 0,
                totalCountries: totalCountries || 0,
                totalCities: totalCities || 0,
                totalRegions,
                totalAdvertisements,
                totalUnitTypes: totalUnitTypes || 0,
                totalBookings: totalBookings || 0,
                recentUsers: Array.isArray(recentUsers) ? recentUsers : [],
                charts: {
                    userGrowth: months.map((m) => ({ label: m.label, count: m.count })),
                    adsByRegion: adsByRegion.map((r) => ({ label: r._id, count: r.count })),
                    adsByCategory: adsByCategory.map((c) => ({ label: c._id, count: c.count })),
                    bookingsByStatus: bookingsByStatus.map((b) => ({ status: b._id, count: b.count })),
                    userTypes: {
                        active: activeUsers,
                        inactive: inactiveUsers,
                        verified: verifiedUsers,
                        unverified: Math.max(0, totalUsers - verifiedUsers),
                        google: googleUsers,
                        apple: appleUsers,
                        local: localUsers,
                    },
                },
                serverTime: new Date().toISOString(),
                environment: process.env.NODE_ENV || 'development',
                dbConnected: true,
            },
        });
    } catch (err) {
        next(err);
    }
};

exports.getUserById = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id)
            .setOptions({ includeInactive: true })
            .select('+active');

        if (!user) {
            return next(new APIError('errors.userNotFound', 404));
        }

        res.status(200).json({
            status: 'success',
            data: { user },
        });
    } catch (err) {
        next(err);
    }
};

exports.createUser = async (req, res, next) => {
    try {
        const { name, email, contactEmail, phone, password, role, isEmailVerified, active } = req.body;

        if (!email || !password) {
            return next(new APIError('errors.missingFields', 400));
        }

        const existingUser = await User.findOne({ email: email.toLowerCase().trim() }).setOptions({ includeInactive: true });
        if (existingUser) {
            return next(new APIError('errors.emailAlreadyExists', 400));
        }

        const normalizedContact = contactEmail ? String(contactEmail).toLowerCase().trim() : '';
        if (normalizedContact && !/^\S+@\S+\.\S+$/.test(normalizedContact)) {
            return next(new APIError('errors.invalidEmail', 400));
        }

        const user = await User.create({
            name: name?.trim() || null,
            email: email.toLowerCase().trim(),
            contactEmail: normalizedContact || null,
            phone: phone?.trim() || null,
            password,
            role: role || 'user',
            isEmailVerified: isEmailVerified === true || isEmailVerified === 'true',
            active: active !== false && active !== 'false',
        });

        const userObj = user.toObject();
        delete userObj.password;

        res.status(201).json({
            status: 'success',
            data: { user: userObj },
        });
    } catch (err) {
        next(err);
    }
};

exports.updateUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id)
            .setOptions({ includeInactive: true })
            .select('+password +active');

        if (!user) {
            return next(new APIError('errors.userNotFound', 404));
        }

        const { name, phone, role, active, isEmailVerified, password, contactEmail } = req.body;

        if (name !== undefined) user.name = name.trim();
        if (phone !== undefined) user.phone = phone.trim();
        if (contactEmail !== undefined) {
            const normalizedContact = String(contactEmail || '').toLowerCase().trim();
            if (normalizedContact && !/^\S+@\S+\.\S+$/.test(normalizedContact)) {
                return next(new APIError('errors.invalidEmail', 400));
            }
            user.contactEmail = normalizedContact || null;
        }
        if (role !== undefined) user.role = role;
        if (active !== undefined) user.active = active === true || active === 'true';
        if (isEmailVerified !== undefined) user.isEmailVerified = isEmailVerified === true || isEmailVerified === 'true';

        if (password !== undefined && password !== null && String(password).trim() !== '') {
            if (String(password).length < 8) {
                return next(new APIError('errors.passwordTooShort', 400));
            }
            user.password = password;
        }

        await user.save();

        const userObj = user.toObject();
        delete userObj.password;

        res.status(200).json({
            status: 'success',
            data: { user: userObj },
        });
    } catch (err) {
        next(err);
    }
};

exports.toggleUserStatus = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id)
            .setOptions({ includeInactive: true })
            .select('+active');

        if (!user) {
            return next(new APIError('errors.userNotFound', 404));
        }

        user.active = !user.active;
        await user.save();

        res.status(200).json({
            status: 'success',
            data: {
                id: user._id,
                active: user.active,
            },
        });
    } catch (err) {
        next(err);
    }
};

exports.deleteUser = async (req, res, next) => {
    try {
        const user = await User.findById(req.params.id).setOptions({ includeInactive: true });

        if (!user) {
            return next(new APIError('errors.userNotFound', 404));
        }

        await deleteUserData(user._id);

        res.status(200).json({
            status: 'success',
            data: null,
        });
    } catch (err) {
        next(err);
    }
};
