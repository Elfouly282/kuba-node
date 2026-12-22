const mongoose = require('mongoose');
const APIError = require('../../../utils/apiError');
const { SuccessResponse } = require('../../../utils/apiResponse');
const Policy = require('../models/policyModel');
const {
    presentPolicy,
    loadPrivacyPolicy,
    pickLang,
    renderPrivacyHtml,
    defaultPrivacyPolicy,
    presentCancellationPolicy,
    loadCancellationPolicy,
    normalizeRules,
    normalizeTerms,
    generateCancellationContent,
    defaultCancellationPolicy,
} = require('../policyService');

exports.getPrivacyPolicy = async (req, res, next) => {
    try {
        const policy = await loadPrivacyPolicy();
        SuccessResponse.ok(res, { data: { policy: presentPolicy(policy) } });
    } catch (err) {
        next(err);
    }
};

exports.renderPrivacyPage = async (req, res, next) => {
    try {
        const policy = await loadPrivacyPolicy();
        const lang = pickLang(req);
        res.set('Cache-Control', 'no-cache');
        res.type('html').send(await renderPrivacyHtml(policy, lang));
    } catch (err) {
        next(err);
    }
};

exports.updatePrivacyPolicy = async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return next(new APIError('errors.somethingWentWrong', 503));
        }

        const titleAr = String(req.body.titleAr || '').trim();
        const titleEn = String(req.body.titleEn || '').trim() || titleAr;
        const contentAr = String(req.body.contentAr || '').trim();
        const contentEn = String(req.body.contentEn || '').trim() || contentAr;
        const contactEmail = String(req.body.contactEmail || '').trim();

        if (!titleEn || !titleAr || !contentEn || !contentAr) {
            return next(new APIError('errors.missingFields', 400));
        }
        if (contactEmail && !/^\S+@\S+\.\S+$/.test(contactEmail)) {
            return next(new APIError('errors.invalidEmail', 400));
        }

        await loadPrivacyPolicy();
        const policy = await Policy.findOne({ slug: 'privacy-policy' });
        if (!policy) return next(new APIError('errors.somethingWentWrong', 404));
        policy.titleEn = titleEn;
        policy.titleAr = titleAr;
        policy.contentEn = contentEn;
        policy.contentAr = contentAr;
        policy.contactEmail = contactEmail || defaultPrivacyPolicy.contactEmail;
        await policy.save();

        SuccessResponse.ok(res, {
            message: req.t('messages.privacyPolicyUpdated'),
            data: { policy: presentPolicy(policy) },
        });
    } catch (err) {
        next(err);
    }
};

exports.getCancellationPolicy = async (req, res, next) => {
    try {
        const policy = await loadCancellationPolicy();
        SuccessResponse.ok(res, { data: { policy: presentCancellationPolicy(policy) } });
    } catch (err) {
        next(err);
    }
};

exports.updateCancellationPolicy = async (req, res, next) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return next(new APIError('errors.somethingWentWrong', 503));
        }

        const titleAr = String(req.body.titleAr || '').trim();
        const titleEn = String(req.body.titleEn || '').trim() || titleAr;
        const notesAr = String(req.body.notesAr || '').trim();
        const notesEn = String(req.body.notesEn || '').trim() || notesAr;
        const rules = normalizeRules(req.body.rules);
        const terms = normalizeTerms(req.body.terms);

        if (!titleEn || !titleAr) {
            return next(new APIError('errors.missingFields', 400));
        }
        if (!rules) {
            return next(new APIError('errors.invalidCancellationRules', 400));
        }

        const generated = generateCancellationContent(rules, notesAr, notesEn, terms);
        await loadCancellationPolicy();
        const policy = await Policy.findOne({ slug: defaultCancellationPolicy.slug });
        if (!policy) return next(new APIError('errors.somethingWentWrong', 404));

        policy.titleEn = titleEn;
        policy.titleAr = titleAr;
        policy.notesEn = notesEn;
        policy.notesAr = notesAr;
        policy.rules = rules;
        policy.terms = terms;
        policy.contentEn = generated.contentEn;
        policy.contentAr = generated.contentAr;
        policy.markModified('terms');
        await policy.save();

        SuccessResponse.ok(res, {
            message: req.t('messages.cancellationPolicyUpdated'),
            data: { policy: presentCancellationPolicy(policy) },
        });
    } catch (err) {
        next(err);
    }
};
