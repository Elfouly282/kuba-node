const path = require('path');
const fs = require('fs');
const mongoose = require('mongoose');
const OnboardingScreen = require('../../../../src/features/onboarding/models/onboardingScreenModel');
const { presentOnboardingScreen, presentOnboardingScreens } = require('../../../../src/features/onboarding/presentOnboardingScreen');
const { getUploadsRoot } = require('../../../../src/config/uploadsPath');
const APIError = require('../../../utils/apiError');

const deleteMediaFile = (mediaPath) => {
    if (!mediaPath) return;
    const abs = path.join(getUploadsRoot(), mediaPath);
    try { fs.unlinkSync(abs); } catch (_) { }
};

const deleteScreenMedia = (screen) => {
    deleteMediaFile(screen?.image);
    deleteMediaFile(screen?.video);
};

const deleteUploadedMedia = (media) => {
    if (!media) return;
    deleteMediaFile(media.image);
    deleteMediaFile(media.video);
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
            data: { screens: presentOnboardingScreens(screens) },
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
            data: { screen: presentOnboardingScreen(screen) },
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

        if (!titleEn || !titleAr) {
            deleteUploadedMedia(req.onboardingMedia);
            return next(new APIError('errors.missingFields', 400));
        }

        const media = req.onboardingMedia || { image: null, video: null, mediaType: 'image' };

        const screen = await OnboardingScreen.create({
            titleEn,
            titleAr,
            descriptionEn: descriptionEn || '',
            descriptionAr: descriptionAr || '',
            image: media.image,
            video: media.video,
            mediaType: media.mediaType,
            order: order !== undefined ? Number(order) : 0,
            active: active !== undefined ? active === 'true' || active === true : true,
        });

        res.status(201).json({
            status: 'success',
            message: req.t('messages.onboardingScreenCreated'),
            data: { screen: presentOnboardingScreen(screen) },
        });
    } catch (err) {
        deleteUploadedMedia(req.onboardingMedia);
        next(err);
    }
};

exports.update = async (req, res, next) => {
    try {
        const screen = await OnboardingScreen
            .findById(req.params.id)
            .setOptions({ includeInactive: true });

        if (!screen) {
            deleteUploadedMedia(req.onboardingMedia);
            return next(new APIError('errors.onboardingScreenNotFound', 404));
        }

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

        const previousMedia = { image: screen.image, video: screen.video };
        if (req.onboardingMedia) {
            screen.image = req.onboardingMedia.image;
            screen.video = req.onboardingMedia.video;
            screen.mediaType = req.onboardingMedia.mediaType;
        }

        await screen.save();

        if (req.onboardingMedia) {
            if (previousMedia.image && previousMedia.image !== screen.image) {
                deleteMediaFile(previousMedia.image);
            }
            if (previousMedia.video && previousMedia.video !== screen.video) {
                deleteMediaFile(previousMedia.video);
            }
        }

        res.status(200).json({
            status: 'success',
            message: req.t('messages.onboardingScreenUpdated'),
            data: { screen: presentOnboardingScreen(screen) },
        });
    } catch (err) {
        deleteUploadedMedia(req.onboardingMedia);
        next(err);
    }
};

exports.remove = async (req, res, next) => {
    try {
        const screen = await OnboardingScreen
            .findById(req.params.id)
            .setOptions({ includeInactive: true });

        if (!screen) return next(new APIError('errors.onboardingScreenNotFound', 404));

        deleteScreenMedia(screen);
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
