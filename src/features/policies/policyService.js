const mongoose = require('mongoose');
const Policy = require('./models/policyModel');
const defaultPrivacyPolicy = require('./defaultPrivacyPolicy');
const defaultCancellationPolicy = require('./defaultCancellationPolicy');
const { lookupSync, translateText } = require('../../../utils/translationService');

const publicBase = () => (process.env.BASE_URL || 'https://kuba-app.com').replace(/\/$/, '');

const presentPolicy = (policy) => {
    const base = publicBase();
    return {
        slug: policy.slug || 'privacy-policy',
        titleEn: policy.titleEn,
        titleAr: policy.titleAr,
        contentEn: policy.contentEn,
        contentAr: policy.contentAr,
        contactEmail: policy.contactEmail || defaultPrivacyPolicy.contactEmail,
        updatedAt: policy.updatedAt || policy.createdAt || new Date(),
        url: `${base}/privacy-policy`,
        urlEn: `${base}/privacy-policy?lang=en`,
        urlAr: `${base}/privacy-policy?lang=ar`,
    };
};

const loadPrivacyPolicy = async () => {
    const fallback = { ...defaultPrivacyPolicy, updatedAt: new Date() };
    if (mongoose.connection.readyState !== 1) return fallback;

    try {
        const policy = await Policy.findOneAndUpdate(
            { slug: 'privacy-policy' },
            { $setOnInsert: defaultPrivacyPolicy },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        return policy || fallback;
    } catch (err) {
        console.error('[privacy-policy] load failed:', err.message);
        return fallback;
    }
};

const escapeHtml = (value) => String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const toParagraphs = (text) => escapeHtml(text)
    .split(/\n{2,}/)
    .map((block) => `<p>${block.replace(/\n/g, '<br>')}</p>`)
    .join('');

const pickLang = (req) => {
    if (req.locale && /^[a-z]{2,3}$/.test(req.locale)) return req.locale;
    const headerLang = String(req.headers.lang || req.headers['x-lang'] || req.query.lang || '').toLowerCase().split(/[-_]/)[0];
    if (/^[a-z]{2,3}$/.test(headerLang)) return headerLang;
    const header = String(req.headers['accept-language'] || '').toLowerCase();
    return header.startsWith('ar') ? 'ar' : 'en';
};

const textForLang = async (arabic, english, lang) => {
    if (lang === 'ar') return arabic || english || '';
    if (lang === 'en') return english || arabic || '';
    const source = arabic || english || '';
    if (!source) return '';
    const stored = lookupSync(source, /[\u0600-\u06FF]/.test(source) ? 'ar' : 'en', lang);
    if (stored) return stored;
    return (await translateText(source, lang, /[\u0600-\u06FF]/.test(source) ? 'ar' : 'en')) || english || arabic || '';
};

const renderPrivacyHtml = async (policy, lang) => {
    const presented = presentPolicy(policy);
    const isAr = lang === 'ar';
    const title = await textForLang(presented.titleAr, presented.titleEn, lang);
    const content = await textForLang(presented.contentAr, presented.contentEn, lang);
    const updated = new Date(presented.updatedAt);
    const updatedLabel = updated.toLocaleDateString(isAr ? 'ar-EG' : 'en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
    const updatedCaption = isAr ? 'آخر تحديث' : 'Last updated';
    const otherLang = isAr ? 'en' : 'ar';
    const otherLabel = isAr ? 'English' : 'العربية';
    const contactLabel = isAr ? 'للتواصل' : 'Contact';

    return `<!DOCTYPE html>
<html lang="${lang}" dir="${isAr ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(title)} | Kuba Tours</title>
<meta name="description" content="Privacy Policy for the Kuba Tours app on Google Play and the App Store.">
<link rel="canonical" href="${escapeHtml(presented.url)}">
<link rel="icon" href="/images/kuba-logo.jpeg">
<style>
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #f4f7f4; color: #1c281c; font-family: Georgia, "Segoe UI", Tahoma, sans-serif; line-height: 1.7; }
  header, main, footer { width: min(820px, calc(100% - 32px)); margin: 0 auto; }
  header { display: flex; justify-content: space-between; align-items: center; gap: 16px; padding: 28px 0 12px; }
  .brand { color: #1c281c; font-weight: 700; text-decoration: none; letter-spacing: 0.04em; }
  .lang { color: #2D4F2E; font-weight: 700; text-decoration: none; }
  h1 { font-size: 2rem; line-height: 1.2; margin: 0 0 8px; }
  .updated { color: #5c6b5c; margin: 0 0 24px; }
  article p { margin: 0 0 14px; white-space: normal; }
  footer { padding: 8px 0 40px; color: #3d4d3d; }
  a { color: #2D4F2E; }
</style>
</head>
<body>
<header>
  <a class="brand" href="/">KUBA TOURS</a>
  <a class="lang" href="/privacy-policy?lang=${otherLang}">${otherLabel}</a>
</header>
<main>
  <h1>${escapeHtml(title)}</h1>
  <p class="updated">${updatedCaption}: ${escapeHtml(updatedLabel)}</p>
  <article>${toParagraphs(content)}</article>
</main>
<footer>
  <p>${contactLabel}: <a href="mailto:${escapeHtml(presented.contactEmail)}">${escapeHtml(presented.contactEmail)}</a></p>
</footer>
</body>
</html>`;
};

const daysWordAr = (days) => (days === 1 ? 'يوم' : (days === 2 ? 'يومين' : 'أيام'));
const daysWordEn = (days) => (days === 1 ? 'day' : 'days');

const normalizeRules = (input) => {
    if (!Array.isArray(input) || !input.length) return null;
    const seen = new Set();
    const rules = [];
    for (const item of input) {
        const daysBefore = Math.round(Number(item?.daysBefore));
        const deductPercent = Number(item?.deductPercent);
        if (!Number.isFinite(daysBefore) || daysBefore < 0) return null;
        if (!Number.isFinite(deductPercent) || deductPercent < 0 || deductPercent > 100) return null;
        if (seen.has(daysBefore)) return null;
        seen.add(daysBefore);
        rules.push({ daysBefore, deductPercent: Math.round(deductPercent * 100) / 100 });
    }
    return rules.sort((a, b) => b.daysBefore - a.daysBefore);
};

const refundLineAr = (rule) => {
    if (rule.deductPercent <= 0) return 'استرجاع كامل بدون خصم.';
    if (rule.deductPercent >= 100) return 'خصم 100% من قيمة الحجز، من غير استرجاع.';
    return `خصم ${rule.deductPercent}% من قيمة الحجز.`;
};

const refundLineEn = (rule) => {
    if (rule.deductPercent <= 0) return 'full refund with no deduction.';
    if (rule.deductPercent >= 100) return '100% of the booking amount is deducted, with no refund.';
    return `${rule.deductPercent}% of the booking amount is deducted.`;
};

const windowAr = (rule, higher) => {
    if (!higher) {
        if (rule.daysBefore === 0) return 'في أي وقت';
        return `قبل ${rule.daysBefore} ${daysWordAr(rule.daysBefore)} أو أكثر من موعد الوصول`;
    }
    if (rule.daysBefore === 0) {
        return `قبل أقل من ${higher.daysBefore} ${daysWordAr(higher.daysBefore)} من موعد الوصول، أو في يوم الوصول`;
    }
    return `قبل ${rule.daysBefore} ${daysWordAr(rule.daysBefore)} وحتى أقل من ${higher.daysBefore} ${daysWordAr(higher.daysBefore)} من موعد الوصول`;
};

const windowEn = (rule, higher) => {
    if (!higher) {
        if (rule.daysBefore === 0) return 'At any time';
        return `${rule.daysBefore} ${daysWordEn(rule.daysBefore)} or more before arrival`;
    }
    if (rule.daysBefore === 0) {
        return `Less than ${higher.daysBefore} ${daysWordEn(higher.daysBefore)} before arrival, or on the arrival day`;
    }
    return `${rule.daysBefore} ${daysWordEn(rule.daysBefore)} before arrival and less than ${higher.daysBefore} ${daysWordEn(higher.daysBefore)}`;
};

const asBool = (value, fallback) => {
    if (value === undefined || value === null || value === '') return fallback;
    if (typeof value === 'boolean') return value;
    if (value === 'true' || value === 1 || value === '1') return true;
    if (value === 'false' || value === 0 || value === '0') return false;
    return fallback;
};

const asPercent = (value, fallback) => {
    const number = Number(value);
    if (!Number.isFinite(number)) return fallback;
    return Math.min(100, Math.max(0, Math.round(number * 100) / 100));
};

const asDays = (value, fallback) => {
    const number = Math.round(Number(value));
    if (!Number.isFinite(number) || number < 0) return fallback;
    return number;
};

const normalizeTerms = (input = {}) => {
    const source = input && typeof input === 'object' ? input : {};
    const defaults = defaultCancellationPolicy.terms;
    return {
        noShowDeductPercent: asPercent(source.noShowDeductPercent, defaults.noShowDeductPercent),
        unusedNightsRefund: asBool(source.unusedNightsRefund, defaults.unusedNightsRefund),
        dateChangeAllowed: asBool(source.dateChangeAllowed, defaults.dateChangeAllowed),
        dateChangeDaysBefore: asDays(source.dateChangeDaysBefore, defaults.dateChangeDaysBefore),
        weatherFullRefund: asBool(source.weatherFullRefund, defaults.weatherFullRefund),
        refundWithinDays: asDays(source.refundWithinDays, defaults.refundWithinDays) || defaults.refundWithinDays,
        feesRefundableInFreeWindow: asBool(source.feesRefundableInFreeWindow, defaults.feesRefundableInFreeWindow),
        hostCancelFullRefund: asBool(source.hostCancelFullRefund, defaults.hostCancelFullRefund),
        lateArrivalKeepsBooking: asBool(source.lateArrivalKeepsBooking, defaults.lateArrivalKeepsBooking),
    };
};

const termsLinesAr = (terms) => {
    const lines = [
        `عدم الحضور من غير إلغاء مسبق: خصم ${terms.noShowDeductPercent}% من قيمة الحجز.`,
        terms.unusedNightsRefund
            ? 'المغادرة قبل موعد الخروج: تُراجع الليالي غير المستخدمة للاسترجاع حسب قواعد الإلغاء.'
            : 'المغادرة قبل موعد الخروج: الليالي غير المستخدمة لا تُسترجع.',
        terms.dateChangeAllowed
            ? `تعديل تاريخ الحجز مسموح حتى ${terms.dateChangeDaysBefore} ${daysWordAr(terms.dateChangeDaysBefore)} قبل الوصول، حسب التوفر وفرق السعر إن وجد.`
            : 'تعديل تاريخ الحجز غير متاح. أي تغيير يتم بإلغاء الحجز الحالي وإنشاء حجز جديد.',
        terms.weatherFullRefund
            ? 'إذا أُلغيت الرحلة أو اليخت أو الجولف كار بسبب الطقس أو حالة البحر غير الآمنة: استرجاع كامل أو إعادة جدولة حسب اختيار العميل.'
            : 'إذا أُلغيت الرحلة بسبب الطقس: يُطبَّق جدول الإلغاء حسب تاريخ الإلغاء.',
        terms.feesRefundableInFreeWindow
            ? 'رسوم النظافة والخدمة تُسترجع فقط إذا تم الإلغاء خلال فترة الاسترجاع الكامل.'
            : 'رسوم النظافة والخدمة غير قابلة للاسترجاع بعد تأكيد الحجز.',
        terms.hostCancelFullRefund
            ? 'إذا ألغى مقدم الخدمة الحجز: يسترد العميل كامل المبلغ المدفوع.'
            : 'إذا ألغى مقدم الخدمة الحجز: يتم التنسيق مع العميل على الاسترجاع أو بديل مناسب.',
        terms.lateArrivalKeepsBooking
            ? 'التأخير في الوصول لا يلغي الحجز تلقائياً، ويظل الحجز قائماً حتى نهاية المدة المحجوزة.'
            : 'التأخير الكبير في الوصول من غير إبلاغ قد يُعامل كعدم حضور.',
        `الاسترجاع المعتمد يتم خلال ${terms.refundWithinDays} ${daysWordAr(terms.refundWithinDays)} من تأكيد الإلغاء.`,
    ];
    return lines;
};

const termsLinesEn = (terms) => {
    const dayWord = (days) => (days === 1 ? 'day' : 'days');
    return [
        `If the guest does not show up and did not cancel in advance, ${terms.noShowDeductPercent}% of the booking amount is deducted.`,
        terms.unusedNightsRefund
            ? 'If the guest leaves before check-out, unused nights are reviewed for a refund under the cancellation rules.'
            : 'If the guest leaves before check-out, unused nights are not refunded.',
        terms.dateChangeAllowed
            ? `Date changes are allowed until ${terms.dateChangeDaysBefore} ${dayWord(terms.dateChangeDaysBefore)} before arrival, subject to availability and any price difference.`
            : 'Date changes are not available. A change requires cancelling the current booking and making a new one.',
        terms.weatherFullRefund
            ? 'If a trip, yacht, or golf car is cancelled because of unsafe weather or sea conditions, the guest receives a full refund or a reschedule.'
            : 'If a trip is cancelled because of weather, the cancellation table applies based on the cancellation date.',
        terms.feesRefundableInFreeWindow
            ? 'Cleaning and service fees are refunded only when the booking is cancelled during the full-refund window.'
            : 'Cleaning and service fees are not refundable after the booking is confirmed.',
        terms.hostCancelFullRefund
            ? 'If the host cancels the booking, the guest receives a full refund of the amount paid.'
            : 'If the host cancels the booking, a refund or a suitable alternative is arranged with the guest.',
        terms.lateArrivalKeepsBooking
            ? 'Late arrival does not cancel the booking automatically. The booking stays active until the end of the reserved period.'
            : 'A long late arrival without notice may be treated as a no-show.',
        `Approved refunds are processed within ${terms.refundWithinDays} ${dayWord(terms.refundWithinDays)} after the cancellation is confirmed.`,
    ];
};

const generateCancellationContent = (rules, notesAr = '', notesEn = '', termsInput = {}) => {
    const sorted = normalizeRules(rules) || defaultCancellationPolicy.rules;
    const terms = normalizeTerms(termsInput);
    const linesAr = sorted.map((rule, index) => `- ${windowAr(rule, sorted[index - 1])}: ${refundLineAr(rule)}`);
    const linesEn = sorted.map((rule, index) => `- ${windowEn(rule, sorted[index - 1])}: ${refundLineEn(rule)}`);
    const extraAr = String(notesAr || '').trim();
    const extraEn = String(notesEn || '').trim();
    return {
        contentAr: [
            'سياسة الإلغاء والاسترجاع سارية على كل حجوزات التطبيق.',
            '',
            'مواعيد الإلغاء:',
            ...linesAr,
            '',
            'أحكام الحجز السياحي:',
            ...termsLinesAr(terms).map((line) => `- ${line}`),
            ...(extraAr ? ['', extraAr] : []),
        ].join('\n'),
        contentEn: [
            'This cancellation and refund policy applies to every booking in the app.',
            '',
            'Cancellation windows:',
            ...linesEn,
            '',
            'Tourism booking terms:',
            ...termsLinesEn(terms).map((line) => `- ${line}`),
            ...(extraEn ? ['', extraEn] : []),
        ].join('\n'),
    };
};

const freeCancellationDaysFromRules = (rules) => {
    const sorted = normalizeRules(rules) || [];
    const free = sorted.find((rule) => rule.deductPercent <= 0);
    return free ? free.daysBefore : null;
};

const presentCancellationPolicy = (policy) => {
    const rules = normalizeRules(policy.rules) || defaultCancellationPolicy.rules;
    const terms = normalizeTerms(policy.terms);
    const generated = generateCancellationContent(rules, policy.notesAr, policy.notesEn, terms);
    return {
        slug: policy.slug || defaultCancellationPolicy.slug,
        titleEn: policy.titleEn || defaultCancellationPolicy.titleEn,
        titleAr: policy.titleAr || defaultCancellationPolicy.titleAr,
        contentEn: generated.contentEn,
        contentAr: generated.contentAr,
        notesEn: policy.notesEn || '',
        notesAr: policy.notesAr || '',
        rules,
        terms,
        freeCancellationDays: freeCancellationDaysFromRules(rules),
        updatedAt: policy.updatedAt || policy.createdAt || new Date(),
    };
};

const seedCancellationPolicy = () => {
    const generated = generateCancellationContent(
        defaultCancellationPolicy.rules,
        defaultCancellationPolicy.notesAr,
        defaultCancellationPolicy.notesEn,
        defaultCancellationPolicy.terms
    );
    return {
        ...defaultCancellationPolicy,
        ...generated,
    };
};

const loadCancellationPolicy = async () => {
    const fallback = { ...seedCancellationPolicy(), updatedAt: new Date() };
    if (mongoose.connection.readyState !== 1) return fallback;

    try {
        const policy = await Policy.findOneAndUpdate(
            { slug: defaultCancellationPolicy.slug },
            { $setOnInsert: seedCancellationPolicy() },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        return policy || fallback;
    } catch (err) {
        console.error('[cancellation-policy] load failed:', err.message);
        return fallback;
    }
};

const snapshotCancellationPolicy = async () => {
    const presented = presentCancellationPolicy(await loadCancellationPolicy());
    return {
        titleEn: presented.titleEn,
        titleAr: presented.titleAr,
        contentEn: presented.contentEn,
        contentAr: presented.contentAr,
        rules: presented.rules,
        terms: presented.terms,
        freeCancellationDays: presented.freeCancellationDays,
        updatedAt: presented.updatedAt,
    };
};

module.exports = {
    presentPolicy,
    loadPrivacyPolicy,
    pickLang,
    renderPrivacyHtml,
    defaultPrivacyPolicy,
    defaultCancellationPolicy,
    normalizeRules,
    normalizeTerms,
    generateCancellationContent,
    freeCancellationDaysFromRules,
    presentCancellationPolicy,
    loadCancellationPolicy,
    snapshotCancellationPolicy,
};
