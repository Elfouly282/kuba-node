const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const OnboardingScreen = require('../../../../src/features/onboarding/models/onboardingScreenModel');
const APIError = require('../../../utils/apiError');

const deleteImageFile = (imagePath) => {
    if (!imagePath) return;
    const abs = path.join(__dirname, '..', '..', '..', '..', 'uploads', imagePath);
    try { fs.unlinkSync(abs); } catch (_) { }
};

exports.getAll = async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(200).json({
                status: 'success',
                results: 0,
                data: { screens: [] },
                dbConnected: false,
            });
        }

        const screens = await OnboardingScreen
            .find()
            .setOptions({ includeInactive: true })
            .sort('order')
            .select('+active');

        res.status(200).json({
            status: 'success',
            results: screens.length,
            data: { screens },
        });
    } catch (err) { next(err); }
};

exports.getOne = async (req, res, next) => {
    try {
        const screen = await OnboardingScreen
            .findById(req.params.id)
            .setOptions({ includeInactive: true })
            .select('+active');

        if (!screen) return next(new APIError('errors.onboardingScreenNotFound', 404));

        res.status(200).json({
            status: 'success',
            data: { screen },
        });
    } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
    try {
        let { titleEn, titleAr, descriptionEn, descriptionAr, order, active } = req.body;
        titleAr = String(titleAr || '').trim();
        titleEn = String(titleEn || '').trim() || titleAr;
        descriptionAr = String(descriptionAr || '').trim();
        descriptionEn = String(descriptionEn || '').trim() || descriptionAr;
        if (!titleAr && titleEn) titleAr = titleEn;

        if (!titleEn || !titleAr) return next(new APIError('errors.missingFields', 400));

        const image = req.file ? `onboarding/${req.file.filename}` : null;

        const screen = await OnboardingScreen.create({
            titleEn,
            titleAr,
            descriptionEn: descriptionEn || '',
            descriptionAr: descriptionAr || '',
            image,
            order: order !== undefined ? Number(order) : 0,
            active: active !== undefined ? active === 'true' || active === true : true,
        });

        res.status(201).json({
            status: 'success',
            message: req.t('messages.onboardingScreenCreated'),
            data: { screen },
        });
    } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
    try {
        const screen = await OnboardingScreen
            .findById(req.params.id)
            .setOptions({ includeInactive: true });

        if (!screen) return next(new APIError('errors.onboardingScreenNotFound', 404));

        const allowed = ['titleEn', 'titleAr', 'descriptionEn', 'descriptionAr', 'order', 'active'];
        allowed.forEach((key) => {
            if (req.body[key] !== undefined) {
                screen[key] = key === 'active'
                    ? req.body[key] === 'true' || req.body[key] === true
                    : key === 'order'
                    ? Number(req.body[key])
                    : req.body[key];
            }
        });

        if (req.file) {
            deleteImageFile(screen.image);
            screen.image = `onboarding/${req.file.filename}`;
        }

        await screen.save();

        res.status(200).json({
            status: 'success',
            message: req.t('messages.onboardingScreenUpdated'),
            data: { screen },
        });
    } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
    try {
        const screen = await OnboardingScreen
            .findById(req.params.id)
            .setOptions({ includeInactive: true });

        if (!screen) return next(new APIError('errors.onboardingScreenNotFound', 404));

        deleteImageFile(screen.image);
        await screen.deleteOne();

        res.status(200).json({
            status: 'success',
            message: req.t('messages.onboardingScreenDeleted'),
        });
    } catch (err) { next(err); }
};

exports.reorder = async (req, res, next) => {
    try {
        const { order } = req.body;

        if (!Array.isArray(order) || !order.length) {
            return next(new APIError('errors.missingFields', 400));
        }

        await Promise.all(
            order.map(({ id, order: idx }) =>
                OnboardingScreen.findByIdAndUpdate(
                    id,
                    { order: Number(idx) },
                    { new: true }
                )
            )
        );

        res.status(200).json({
            status: 'success',
            message: req.t('messages.onboardingScreensReordered'),
        });
    } catch (err) { next(err); }
};
