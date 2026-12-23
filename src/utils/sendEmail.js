const nodemailer = require('nodemailer');

let _transporter = null;

const getTransporter = () => {
    if (_transporter) return _transporter;

    const port = Number(process.env.EMAIL_PORT) || 465;
    _transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port,
        secure: port === 465,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
        tls: { rejectUnauthorized: false },
    });
    return _transporter;
};

const sendEmail = (to, subject, html, attachments) =>
    getTransporter().sendMail({
        from: `"Kuba" <${process.env.EMAIL_USER}>`,
        to,
        subject,
        html,
        ...(Array.isArray(attachments) && attachments.length ? { attachments } : {}),
    });

const greeting = (name, isAr) => {
    if (!name || name === 'null') return isAr ? 'مرحباً،' : 'Hello,';
    return isAr ? `مرحباً ${name}،` : `Hi ${name},`;
};

const sendVerificationEmail = (to, name, token, locale) => {
    const url = `${process.env.BASE_URL}/api/v1/auth/verify-email/${token}`;
    const isAr = locale === 'ar';

    const subject = isAr ? 'تأكيد البريد الإلكتروني - Kuba' : 'Verify your email – Kuba';
    const html = isAr
        ? `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(name, true)}</h2>
               <p>شكراً لتسجيلك في <strong>Kuba</strong>. اضغط على الزر لتأكيد بريدك الإلكتروني.</p>
               <a href="${url}" style="display:inline-block;padding:12px 24px;background:#1a1a1a;color:#fff;text-decoration:none;border-radius:4px">تأكيد البريد الإلكتروني</a>
               <p style="color:#888;font-size:13px;margin-top:16px">الرابط صالح 24 ساعة.</p>
           </div>`
        : `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(name, false)}</h2>
               <p>Thanks for signing up for <strong>Kuba</strong>. Click below to verify your email.</p>
               <a href="${url}" style="display:inline-block;padding:12px 24px;background:#1a1a1a;color:#fff;text-decoration:none;border-radius:4px">Verify Email</a>
               <p style="color:#888;font-size:13px;margin-top:16px">This link expires in 24 hours.</p>
           </div>`;

    return sendEmail(to, subject, html);
};

const sendPasswordResetOtpEmail = (to, name, otp, locale) => {
    const isAr = locale === 'ar';

    const subject = isAr ? 'رمز إعادة تعيين كلمة المرور - Kuba' : 'Your password reset code – Kuba';
    const html = isAr
        ? `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(name, true)}</h2>
               <p>تلقينا طلباً لإعادة تعيين كلمة مرور حسابك في <strong>Kuba</strong>.</p>
               <p>استخدم الرمز التالي:</p>
               <div style="font-size:36px;font-weight:bold;letter-spacing:10px;text-align:center;padding:20px;background:#f4f4f4;border-radius:8px;margin:24px 0">
                   ${otp}
               </div>
               <p style="color:#888;font-size:13px">الرمز صالح لمدة 10 دقائق فقط. إذا لم تطلب إعادة التعيين تجاهل هذا البريد.</p>
           </div>`
        : `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(name, false)}</h2>
               <p>We received a request to reset your <strong>Kuba</strong> password.</p>
               <p>Use the code below:</p>
               <div style="font-size:36px;font-weight:bold;letter-spacing:10px;text-align:center;padding:20px;background:#f4f4f4;border-radius:8px;margin:24px 0">
                   ${otp}
               </div>
               <p style="color:#888;font-size:13px">This code expires in 10 minutes. If you didn't request a reset, ignore this email.</p>
           </div>`;

    return sendEmail(to, subject, html);
};

const sendOwnerListingContactOtpEmail = (to, otp, locale) => {
    const isAr = locale === 'ar';
    const subject = isAr ? 'رمز التحقق من بريدك - Kuba' : 'Your verification code – Kuba';
    const html = isAr
        ? `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(null, true)}</h2>
               <p>استخدم الرمز التالي للتحقق من بريدك قبل إرسال طلب إضافة الإعلان على <strong>Kuba</strong>:</p>
               <div style="font-size:36px;font-weight:bold;letter-spacing:10px;text-align:center;padding:20px;background:#f4f4f4;border-radius:8px;margin:24px 0">${otp}</div>
               <p style="color:#888;font-size:13px">الرمز صالح 10 دقائق.</p>
           </div>`
        : `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(null, false)}</h2>
               <p>Use this code to verify your email before submitting your listing request on <strong>Kuba</strong>:</p>
               <div style="font-size:36px;font-weight:bold;letter-spacing:10px;text-align:center;padding:20px;background:#f4f4f4;border-radius:8px;margin:24px 0">${otp}</div>
               <p style="color:#888;font-size:13px">Valid for 10 minutes.</p>
           </div>`;
    return sendEmail(to, subject, html);
};

const sendOwnerRequestPendingEmail = (to, name, listingTitle, locale) => {
    const isAr = locale === 'ar';
    const title = listingTitle || (isAr ? 'إعلانك' : 'your listing');
    const subject = isAr ? 'تم استلام طلب إعلانك - Kuba' : 'We received your listing request – Kuba';
    const html = isAr
        ? `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(name, true)}</h2>
               <p>تم استلام طلبك لإضافة «<strong>${title}</strong>» وهو الآن <strong>قيد المراجعة</strong>.</p>
               <p>سنراسلك على هذا البريد عند القبول أو الرفض.</p>
           </div>`
        : `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(name, false)}</h2>
               <p>We received your request to add «<strong>${title}</strong>». It is now <strong>under review</strong>.</p>
               <p>We will email you here when it is approved or rejected.</p>
           </div>`;
    return sendEmail(to, subject, html);
};

const sendOwnerRequestApprovedEmail = (to, name, listingTitle, dashboardEmail, locale, isAdditional = false) => {
    const isAr = locale === 'ar';
    const title = listingTitle || (isAr ? 'إعلانك' : 'your listing');

    if (isAdditional) {
        const subject = isAr ? 'تم قبول إعلانك الجديد - Kuba' : 'Your new listing was approved – Kuba';
        const html = isAr
            ? `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
                   <h2>${greeting(name, true)}</h2>
                   <p>تم <strong>قبول</strong> طلب إضافة «<strong>${title}</strong>».</p>
                   <p>الإعلان ظهر الآن مع باقي إعلاناتك في لوحة المالك، وأصبح منشوراً في التطبيق.</p>
               </div>`
            : `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
                   <h2>${greeting(name, false)}</h2>
                   <p>Your request to add «<strong>${title}</strong>» was <strong>approved</strong>.</p>
                   <p>The listing now appears with your other listings in the host dashboard and is live in the app.</p>
               </div>`;
        return sendEmail(to, subject, html);
    }

    const subject = isAr ? 'تم قبول طلبك كمقدّم خدمة - Kuba' : 'Your host application was approved – Kuba';
    const html = isAr
        ? `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(name, true)}</h2>
               <p>يسعدنا إبلاغك بأنه تم <strong>قبول</strong> طلبك للتسجيل كمقدّم خدمة على <strong>Kuba</strong>.</p>
               <p>تم تفعيل حسابك كصاحب إعلان، وإعلانك «<strong>${title}</strong>» أصبح منشوراً في التطبيق.</p>
               <p>سجّل الدخول إلى لوحة المالك عبر <strong>/admin</strong> بالبريد <strong>${dashboardEmail || ''}</strong> وكلمة المرور اللي اخترتها لحساب @kuba-app.com.</p>
           </div>`
        : `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(name, false)}</h2>
               <p>Great news — your request to join <strong>Kuba</strong> as a host has been <strong>approved</strong>.</p>
               <p>Your listing «<strong>${title}</strong>» is live in the app.</p>
               <p>Sign in at <strong>/admin</strong> with <strong>${dashboardEmail || ''}</strong> and the @kuba-app.com password from your application.</p>
           </div>`;

    return sendEmail(to, subject, html);
};

const sendOwnerRequestRejectedEmail = (to, name, reason, locale) => {
    const isAr = locale === 'ar';
    const reasonBlock = reason
        ? (isAr
            ? `<p>السبب: ${reason}</p>`
            : `<p>Reason: ${reason}</p>`)
        : '';

    const subject = isAr ? 'تحديث بخصوص طلب التسجيل كمقدّم خدمة - Kuba' : 'Update on your host application – Kuba';
    const html = isAr
        ? `<div dir="rtl" style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(name, true)}</h2>
               <p>بعد المراجعة، لم يتم قبول طلبك للتسجيل كمقدّم خدمة على <strong>Kuba</strong> حالياً.</p>
               ${reasonBlock}
               <p>يمكنك تعديل البيانات وإرسال طلب جديد لاحقاً.</p>
           </div>`
        : `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto">
               <h2>${greeting(name, false)}</h2>
               <p>After review, your host application on <strong>Kuba</strong> was not approved at this time.</p>
               ${reasonBlock}
               <p>You may update your details and submit a new request later.</p>
           </div>`;

    return sendEmail(to, subject, html);
};

const sendBookingConfirmationEmail = ({
    to,
    subject,
    locale,
    name,
    reference,
    property,
    total,
    lead,
    attachedNote,
    filename,
    pdf,
    items,
}) => {
    const isAr = locale === 'ar';
    const safe = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
    const rows = (Array.isArray(items) ? items : []).map((item) => `
        <tr>
            <td style="padding:8px 0;border-bottom:1px solid #eadfca">
                <strong>${safe(item.title)}</strong>
                <div style="color:#6d7a72;font-size:12px">${safe(item.when)}</div>
            </td>
            <td style="padding:8px 0;border-bottom:1px solid #eadfca;text-align:end;white-space:nowrap">${safe(item.amount)}</td>
        </tr>`).join('');
    const trip = rows
        ? `<p style="margin:16px 0 6px;font-weight:700">${isAr ? 'عناصر الرحلة' : 'Trip items'}</p>
           <table style="width:100%;border-collapse:collapse">${rows}</table>`
        : '';
    const html = isAr
        ? `<div dir="rtl" style="font-family:Tahoma,Arial,sans-serif;max-width:600px;margin:auto;color:#16321c">
               <div style="background:#0e2414;color:#fff;padding:22px 24px;border-radius:16px 16px 0 0">
                   <div style="font-size:18px;font-weight:800;letter-spacing:1px">KUBA <span style="color:#d4af37">TOURS</span></div>
               </div>
               <div style="border:1px solid #eadfca;border-top:0;padding:22px 24px;border-radius:0 0 16px 16px">
                   <h2 style="margin:0 0 8px">${greeting(name, true)}</h2>
                   <p>${safe(lead)}</p>
                   <p>الإعلان: <strong>${safe(property)}</strong></p>
                   <p>رقم الحجز: <strong style="color:#8a7340">${safe(reference)}</strong></p>
                   <p>الإجمالي: <strong>${safe(total)}</strong></p>
                   ${trip}
                   <p style="color:#6d7a72;font-size:13px">${safe(attachedNote)}</p>
               </div>
           </div>`
        : `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;color:#16321c">
               <div style="background:#0e2414;color:#fff;padding:22px 24px;border-radius:16px 16px 0 0">
                   <div style="font-size:18px;font-weight:800;letter-spacing:1px">KUBA <span style="color:#d4af37">TOURS</span></div>
               </div>
               <div style="border:1px solid #eadfca;border-top:0;padding:22px 24px;border-radius:0 0 16px 16px">
                   <h2 style="margin:0 0 8px">${greeting(name, false)}</h2>
                   <p>${safe(lead)}</p>
                   <p>Listing: <strong>${safe(property)}</strong></p>
                   <p>Reference: <strong style="color:#8a7340">${safe(reference)}</strong></p>
                   <p>Total: <strong>${safe(total)}</strong></p>
                   ${trip}
                   <p style="color:#6d7a72;font-size:13px">${safe(attachedNote)}</p>
               </div>
           </div>`;

    const attachments = pdf ? [{
        filename: filename || 'Kuba-invoice.pdf',
        content: pdf,
        contentType: 'application/pdf',
    }] : [];

    return sendEmail(to, subject, html, attachments);
};

module.exports = {
    sendBookingConfirmationEmail,
    sendVerificationEmail,
    sendPasswordResetOtpEmail,
    sendOwnerListingContactOtpEmail,
    sendOwnerRequestPendingEmail,
    sendOwnerRequestApprovedEmail,
    sendOwnerRequestRejectedEmail,
};
