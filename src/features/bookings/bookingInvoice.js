const fs = require('fs');
const path = require('path');
const { presentConfirmation } = require('./quote');
const { presentReceiptLine } = require('../../../utils/localize');
const { htmlToPdf } = require('../../utils/htmlToPdf');
const { sendBookingConfirmationEmail } = require('../../utils/sendEmail');

const CAIRO = 'Africa/Cairo';

const escapeHtml = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const logoDataUri = () => {
    const file = path.join(__dirname, '../../../images/kuba-logo.jpg');
    if (!fs.existsSync(file)) return '';
    return `data:image/jpeg;base64,${fs.readFileSync(file).toString('base64')}`;
};

const formatMoney = (amount, currency, isAr) => {
    const formatted = new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2,
    }).format(Number(amount) || 0);
    const unit = currency === 'EGP' ? (isAr ? 'ج.م' : 'EGP') : (currency === 'USD' ? (isAr ? 'دولار' : 'USD') : (currency || ''));
    return `${formatted} ${unit}`.trim();
};

const formatWhen = (value, isAr, withTime) => {
    const date = value instanceof Date ? value : new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    return new Intl.DateTimeFormat(isAr ? 'ar-EG-u-nu-latn' : 'en-GB', {
        timeZone: CAIRO,
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        ...(withTime ? { hour: '2-digit', minute: '2-digit' } : {}),
    }).format(date);
};

const plain = (booking) => (typeof booking?.toJSON === 'function' ? booking.toJSON() : (booking || {}));

const pickTitle = (isAr, ar, en) => (isAr ? (ar || en || '') : (en || ar || ''));

const buildInvoiceModel = (booking, locale = 'ar') => {
    const isAr = locale === 'ar';
    const obj = plain(booking);
    const confirmation = presentConfirmation(obj);
    const ad = obj.advertisement && typeof obj.advertisement === 'object' ? obj.advertisement : {};
    const room = obj.room && typeof obj.room === 'object' ? obj.room : null;
    const guest = confirmation.guest || {};
    const stay = confirmation.stay || {};
    const payment = confirmation.payment || {};
    const currency = payment.currency || 'USD';

    const lines = (confirmation.price?.lines || [])
        .map((line) => presentReceiptLine(line, locale))
        .filter(Boolean)
        .map((line) => ({
            label: line.label,
            amount: formatMoney(line.amount, currency, isAr),
        }));

    const items = (Array.isArray(obj.items) ? obj.items : []).map((item) => {
        const itemAd = item.advertisement && typeof item.advertisement === 'object' ? item.advertisement : {};
        const snap = item.staySnapshot || {};
        return {
            title: pickTitle(isAr, snap.titleAr || itemAd.titleAr, snap.title || itemAd.title),
            when: [formatWhen(item.startDate, isAr, true), formatWhen(item.endDate, isAr, true)].filter(Boolean).join(' — '),
            amount: formatMoney(item.totalPrice, item.priceBreakdown?.currency || currency, isAr),
        };
    }).filter((item) => item.title);

    return {
        isAr,
        reference: confirmation.reference || '',
        issuedAt: formatWhen(obj.createdAt || new Date(), isAr, false),
        guestName: guest.name || '',
        guestEmail: guest.email || obj.user?.email || '',
        accountEmail: obj.user?.email || '',
        guestPhone: [guest.phoneCountryCode, guest.phone].filter(Boolean).join(' '),
        guests: isAr
            ? `${guest.adults ?? 1} بالغين${guest.children ? ` · ${guest.children === 1 ? 'طفل' : `${guest.children} أطفال`}` : ''}`
            : `${guest.adults ?? 1} adults${guest.children ? ` · ${guest.children} ${guest.children === 1 ? 'child' : 'children'}` : ''}`,
        property: pickTitle(isAr, stay.propertyTitleAr || ad.titleAr, stay.propertyTitle || ad.title),
        room: room ? pickTitle(isAr, room.titleAr, room.title) : '',
        location: pickTitle(isAr, ad.locationAr || ad.addressAr, ad.location || ad.address),
        checkIn: formatWhen(stay.checkIn, isAr, false),
        checkOut: formatWhen(stay.checkOut, isAr, false),
        checkInTime: stay.checkInTime || '',
        checkOutTime: stay.checkOutTime || '',
        paymentLabel: isAr ? (payment.methodLabelAr || payment.methodLabel || '') : (payment.methodLabel || payment.methodLabelAr || ''),
        paymentStatus: obj.paymentStatus || payment.status || 'unpaid',
        total: formatMoney(payment.amount, currency, isAr),
        lines,
        items,
        plan: obj.bookingType === 'plan' || items.length > 1,
    };
};

const copyFor = (isAr) => (isAr
    ? {
        brand: 'كوبا تورز',
        kicker: 'فاتورة حجز',
        hello: 'تم استلام حجزك بنجاح',
        reference: 'رقم الحجز',
        issued: 'تاريخ الإصدار',
        guest: 'بيانات الضيف',
        name: 'الاسم',
        stay: 'تفاصيل الإقامة',
        property: 'الإعلان',
        room: 'الغرفة',
        location: 'الموقع',
        checkIn: 'الوصول',
        checkOut: 'المغادرة',
        guests: 'الضيوف',
        trip: 'عناصر الرحلة',
        description: 'البيان',
        amount: 'المبلغ',
        total: 'الإجمالي',
        payment: 'طريقة الدفع',
        unpaid: 'الدفع عند الوصول',
        paid: 'مدفوع',
        note: 'الحجز مسجّل وبنراجع التوفر مع مقدّم الخدمة. الفاتورة دي إثبات للحجز.',
        emailLead: 'حجزك اتسجل بنجاح.',
        emailAttached: 'فاتورة PDF مرفقة مع هذا البريد.',
        emailPlain: 'تفاصيل الحجز موجودة في الرسالة دي.',
        emailSubject: (reference) => `تم استلام حجزك ${reference} - Kuba`,
    }
    : {
        brand: 'Kuba Tours',
        kicker: 'Booking invoice',
        hello: 'Your booking was received',
        reference: 'Booking reference',
        issued: 'Issued',
        guest: 'Guest',
        name: 'Name',
        stay: 'Stay',
        property: 'Listing',
        room: 'Room',
        location: 'Location',
        checkIn: 'Check-in',
        checkOut: 'Check-out',
        guests: 'Guests',
        trip: 'Trip items',
        description: 'Description',
        amount: 'Amount',
        total: 'Total',
        payment: 'Payment',
        unpaid: 'Pay on arrival',
        paid: 'Paid',
        note: 'Your booking is saved. We confirm availability with the host. This invoice is your record.',
        emailLead: 'Your booking was received.',
        emailAttached: 'The PDF invoice is attached.',
        emailPlain: 'The booking details are in this email.',
        emailSubject: (reference) => `Your booking ${reference} was received – Kuba`,
    });

const row = (label, value, ltr) => (value
    ? `<div class="pair"><span>${escapeHtml(label)}</span><strong${ltr ? ' dir="ltr"' : ''}>${escapeHtml(value)}</strong></div>`
    : '');

const buildInvoiceHtml = (model) => {
    const copy = copyFor(model.isAr);
    const dir = model.isAr ? 'rtl' : 'ltr';
    const logo = logoDataUri();
    const paymentText = model.paymentStatus === 'paid' ? copy.paid : `${model.paymentLabel || copy.unpaid}`;
    const itemRows = model.items.map((item) => `
        <tr>
            <td>${escapeHtml(item.title)}<div class="muted">${escapeHtml(item.when)}</div></td>
            <td class="num">${escapeHtml(item.amount)}</td>
        </tr>`).join('');
    const lineRows = model.lines.map((line) => `
        <tr>
            <td>${escapeHtml(line.label)}</td>
            <td class="num">${escapeHtml(line.amount)}</td>
        </tr>`).join('');

    return `<!DOCTYPE html>
<html lang="${model.isAr ? 'ar' : 'en'}" dir="${dir}">
<head>
<meta charset="utf-8">
<style>
  @page { size: A4; margin: 0; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: #f4efe4;
    color: #16321c;
    font-family: "Segoe UI", Tahoma, Arial, sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .sheet { min-height: 100vh; }
  .hero {
    background: #0e2414;
    color: #fff;
    padding: 28px 36px 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
  }
  .brand { display: flex; align-items: center; gap: 14px; }
  .logo {
    width: 58px; height: 58px; border-radius: 16px;
    border: 2px solid #d4af37; object-fit: cover; background: #234927;
  }
  .logo-fallback {
    width: 58px; height: 58px; border-radius: 16px;
    border: 2px solid #d4af37; display: flex; align-items: center; justify-content: center;
    color: #d4af37; font-weight: 800;
  }
  .name { font-size: 22px; letter-spacing: 1px; font-weight: 800; }
  .gold { color: #d4af37; }
  .kicker { margin: 4px 0 0; font-size: 12px; letter-spacing: 2px; color: #f4e7bd; }
  .ref-block { text-align: ${model.isAr ? 'left' : 'right'}; }
  .ref-label { font-size: 11px; letter-spacing: 1px; color: #f4e7bd; }
  .ref { font-size: 22px; font-weight: 800; color: #d4af37; margin-top: 4px; }
  .body { padding: 28px 36px 36px; }
  h1 { margin: 0 0 6px; font-size: 26px; }
  .lead { margin: 0 0 18px; color: #5c6b60; font-size: 14px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 18px; }
  .card {
    background: #fff; border: 1px solid #eadfca; border-radius: 16px; padding: 16px 18px;
  }
  .card h2 {
    margin: 0 0 10px; font-size: 13px; letter-spacing: 1px; color: #8a7340;
  }
  .pair { display: flex; justify-content: space-between; gap: 12px; padding: 6px 0; border-bottom: 1px solid #f3ecdf; font-size: 13px; }
  .pair span { color: #6d7a72; }
  .pair strong { text-align: ${model.isAr ? 'left' : 'right'}; }
  .pair strong[dir="ltr"] { unicode-bidi: isolate; }
  table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 16px; overflow: hidden; }
  th {
    background: #16321c; color: #f4e7bd; text-align: ${model.isAr ? 'right' : 'left'};
    font-size: 12px; letter-spacing: 0.5px; padding: 12px 16px;
  }
  td { padding: 12px 16px; border-bottom: 1px solid #f3ecdf; font-size: 14px; vertical-align: top; }
  tr:last-child td { border-bottom: 0; }
  .num { text-align: ${model.isAr ? 'left' : 'right'}; font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 700; }
  .muted { color: #7b877f; font-size: 12px; margin-top: 3px; font-weight: 500; }
  .section { margin: 8px 0 10px; font-size: 13px; color: #8a7340; letter-spacing: 1px; }
  .total {
    margin-top: 14px; background: #0e2414; color: #fff; border-radius: 16px;
    padding: 16px 18px; display: flex; justify-content: space-between; align-items: center;
  }
  .total span { color: #f4e7bd; letter-spacing: 1px; }
  .total strong { color: #d4af37; font-size: 26px; }
  .note { margin: 16px 0 0; color: #6d7a72; font-size: 12px; line-height: 1.7; }
</style>
</head>
<body>
  <div class="sheet">
    <header class="hero">
      <div class="brand">
        ${logo ? `<img class="logo" src="${logo}" alt="Kuba">` : '<div class="logo-fallback">K</div>'}
        <div>
          <div class="name">KUBA <span class="gold">TOURS</span></div>
          <p class="kicker">${copy.kicker}</p>
        </div>
      </div>
      <div class="ref-block">
        <div class="ref-label">${copy.reference}</div>
        <div class="ref">${escapeHtml(model.reference || '—')}</div>
      </div>
    </header>
    <main class="body">
      <h1>${copy.hello}</h1>
      <p class="lead">${copy.issued}: ${escapeHtml(model.issuedAt)}</p>
      <div class="grid">
        <section class="card">
          <h2>${copy.guest}</h2>
          ${row(copy.name, model.guestName)}
          ${row(copy.guests, model.guests)}
          ${row(model.isAr ? 'البريد' : 'Email', model.guestEmail, true)}
          ${row(model.isAr ? 'الهاتف' : 'Phone', model.guestPhone, true)}
        </section>
        <section class="card">
          <h2>${copy.stay}</h2>
          ${row(copy.property, model.property)}
          ${row(copy.room, model.room)}
          ${row(copy.location, model.location)}
          ${row(copy.checkIn, [model.checkIn, model.checkInTime].filter(Boolean).join(' · '))}
          ${row(copy.checkOut, [model.checkOut, model.checkOutTime].filter(Boolean).join(' · '))}
        </section>
      </div>
      ${model.plan && itemRows ? `<p class="section">${copy.trip}</p>
      <table>
        <thead><tr><th>${copy.description}</th><th class="num">${copy.amount}</th></tr></thead>
        <tbody>${itemRows}</tbody>
      </table>` : ''}
      ${lineRows ? `<p class="section">${model.plan ? (model.isAr ? 'تفاصيل السعر' : 'Price details') : ''}</p>
      <table>
        <thead><tr><th>${copy.description}</th><th class="num">${copy.amount}</th></tr></thead>
        <tbody>${lineRows}</tbody>
      </table>` : ''}
      <div class="total">
        <span>${copy.total}<br><small style="color:#c8d2cb;letter-spacing:0">${escapeHtml(copy.payment)}: ${escapeHtml(paymentText)}</small></span>
        <strong>${escapeHtml(model.total)}</strong>
      </div>
      <p class="note">${copy.note}</p>
    </main>
  </div>
</body>
</html>`;
};

const buildBookingInvoicePdf = async (booking, locale) => {
    const model = buildInvoiceModel(booking, locale);
    const pdf = await htmlToPdf(buildInvoiceHtml(model));
    return { model, pdf };
};

const deliverBookingInvoice = async (booking, accountLanguage) => {
    const saved = booking?.user && typeof booking.user === 'object' ? booking.user.language : '';
    const locale = accountLanguage === 'ar' || accountLanguage === 'en'
        ? accountLanguage
        : (saved === 'en' ? 'en' : 'ar');
    const model = buildInvoiceModel(booking, locale);
    const recipients = [...new Set([model.guestEmail, model.accountEmail]
        .map((email) => String(email || '').trim().toLowerCase())
        .filter(Boolean))];
    if (!recipients.length) return { sent: false, reason: 'no-email' };

    let pdf = null;
    try {
        pdf = await htmlToPdf(buildInvoiceHtml(model));
    } catch (error) {
        console.error('Booking invoice PDF skipped:', error.message);
    }

    try {
        const copy = copyFor(model.isAr);
        await sendBookingConfirmationEmail({
            to: recipients.join(', '),
            subject: copy.emailSubject(model.reference),
            locale: model.isAr ? 'ar' : 'en',
            name: model.guestName,
            reference: model.reference,
            property: model.property,
            total: model.total,
            lead: copy.emailLead,
            attachedNote: pdf ? copy.emailAttached : copy.emailPlain,
            filename: `Kuba-${model.reference || 'invoice'}.pdf`,
            pdf,
            items: model.items,
        });
        return { sent: true, pdf: Boolean(pdf) };
    } catch (error) {
        console.error('Booking invoice email failed:', error.message);
        return { sent: false, reason: error.message };
    }
};

module.exports = {
    buildInvoiceModel,
    buildInvoiceHtml,
    buildBookingInvoicePdf,
    deliverBookingInvoice,
};
