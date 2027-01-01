
const dns = require('dns');
try {
    dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (_) { }

const path = require('path');

console.log('KUBA SERVER STARTING...');

const dotenv = require('dotenv');

const envResult = dotenv.config({
    path: path.join(__dirname, '..', '.env')
});

if (envResult.error) {
    dotenv.config({
        path: path.join(__dirname, '..', 'config.env')
    });
}

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const dbConnection = require('./config/database');
const { getUploadsRoot } = require('./config/uploadsPath');
const { i18nMiddleware } = require('../utils/i18n');
const { localizeResponseMiddleware } = require('../utils/localize');
const globalErrorHandler = require('./middleware/errorMiddleware');
const APIError = require('./utils/apiError');
const { SuccessResponse } = require('./utils/apiResponse');

const authRoutes = require('./features/auth/routes/authRoutes');
const onboardingRoutes = require('./features/onboarding/routes/onboardingRoutes');
const categoryRoutes = require('./features/categories/routes/categoryRoutes');
const sectionRoutes = require('./features/sections/routes/sectionRoutes');
const bannerRoutes = require('./features/banners/routes/bannerRoutes');
const flashsaleRoutes = require('./features/flashsale/routes/flashsaleRoutes');
const advertisementRoutes = require('./features/advertisements/routes/advertisementRoutes');
const searchRoutes = require('./features/search/routes/searchRoutes');
const countryRoutes = require('./features/countries/routes/countryRoutes');
const cityRoutes = require('./features/cities/routes/cityRoutes');
const regionRoutes = require('./features/regions/routes/regionRoutes');
const unitTypeRoutes = require('./features/unit-types/routes/unitTypeRoutes');
const bookingRoutes = require('./features/bookings/routes/bookingRoutes');
const beds24WebhookRoutes = require('./features/beds24/routes/webhookRoutes');
const adminBeds24Routes = require('../admin/features/beds24/routes/beds24Routes');
const wishlistRoutes = require('./features/wishlist/routes/wishlistRoutes');
const roomRoutes = require('./features/rooms/routes/roomRoutes');
const policyRoutes = require('./features/policies/routes/policyRoutes');
const cancellationPolicyRoutes = require('./features/policies/routes/cancellationPolicyRoutes');
const ownerRequestRoutes = require('./features/owner-requests/routes/ownerRequestRoutes');
const mapsRoutes = require('./features/maps/routes/mapsRoutes');
const reviewRoutes = require('./features/reviews/routes/reviewRoutes');
const chatRoutes = require('./features/chat/routes/chatRoutes');
const adminPolicyRoutes = require('../admin/features/policies/routes/policyRoutes');
const adminCancellationPolicyRoutes = require('../admin/features/policies/routes/cancellationPolicyRoutes');
const { renderPrivacyPage } = require('./features/policies/controllers/policyController');

const adminAuthRoutes = require('../admin/features/auth/routes/authRoutes');
const adminOnboardingRoutes = require('../admin/features/onboarding/routes/onboardingRoutes');
const adminUserRoutes = require('../admin/features/users/routes/userRoutes');
const adminCategoryRoutes = require('../admin/features/categories/routes/categoryRoutes');
const adminSectionRoutes = require('../admin/features/sections/routes/sectionRoutes');
const adminBannerRoutes = require('../admin/features/banners/routes/bannerRoutes');
const adminFlashsaleRoutes = require('../admin/features/flashsale/routes/flashsaleRoutes');
const adminAdvertisementRoutes = require('../admin/features/advertisements/routes/advertisementRoutes');
const adminCountryRoutes = require('../admin/features/countries/routes/countryRoutes');
const adminCityRoutes = require('../admin/features/cities/routes/cityRoutes');
const adminRegionRoutes = require('../admin/features/regions/routes/regionRoutes');
const adminUnitTypeRoutes = require('../admin/features/unit-types/routes/unitTypeRoutes');
const adminBookingRoutes = require('../admin/features/bookings/routes/bookingRoutes');
const adminPaymentMethodRoutes = require('../admin/features/payments/routes/paymentMethodRoutes');
const adminNotificationRoutes = require('../admin/features/notifications/routes/notificationRoutes');
const adminOwnerRequestRoutes = require('../admin/features/owner-requests/routes/ownerRequestRoutes');
const adminReviewRoutes = require('../admin/features/reviews/routes/reviewRoutes');
const adminChatRoutes = require('../admin/features/chat/routes/chatRoutes');

console.log('NODE_ENV:', process.env.NODE_ENV);
console.log('DB_URI exists:', Boolean(process.env.DB_URI));
console.log('PORT from environment:', process.env.PORT || 'not set');

console.log('BEFORE DB CONNECTION');

try {
    dbConnection();
    console.log('AFTER DB CONNECTION CALL');
} catch (error) {
    console.error('DB CONNECTION SYNC ERROR:', error.stack || error);
}

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

app.use(i18nMiddleware);
app.use(localizeResponseMiddleware);

const staticAssetOptions = {
    etag: true,
    lastModified: true,
    maxAge: process.env.NODE_ENV === 'production' ? '7d' : 0,
    setHeaders(res, filePath) {
        if (filePath.endsWith('.html')) {
            res.setHeader('Cache-Control', 'no-cache');
        }
    },
};

app.use('/uploads', express.static(getUploadsRoot(), staticAssetOptions));
app.use('/images', express.static(path.join(__dirname, '..', 'images'), staticAssetOptions));
app.use('/landing', express.static(path.join(__dirname, '..', 'landing'), staticAssetOptions));
app.use('/add-advertise', express.static(path.join(__dirname, '..', 'add-advertise'), staticAssetOptions));

// Serve Dashboard UI
app.get('/admin', (_req, res) => res.sendFile(path.join(__dirname, '..', 'dashboard', 'index.html')));
app.get('/admin/', (_req, res) => res.sendFile(path.join(__dirname, '..', 'dashboard', 'index.html')));
app.use('/admin', express.static(path.join(__dirname, '..', 'dashboard'), staticAssetOptions));
app.use('/dashboard', express.static(path.join(__dirname, '..', 'dashboard'), staticAssetOptions));

// Client APIs
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/onboarding', onboardingRoutes);
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/sections', sectionRoutes);
app.use('/api/v1/banners', bannerRoutes);
app.use('/api/v1/flashsale', flashsaleRoutes);
app.use('/api/v1/search', searchRoutes);
app.use('/api/v1/advertisements', advertisementRoutes);
app.use('/api/v1/countries', countryRoutes);
app.use('/api/v1/cities', cityRoutes);
app.use('/api/v1/regions', regionRoutes);
app.use('/api/v1/unit-types', unitTypeRoutes);
app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/webhooks/beds24', beds24WebhookRoutes);
app.use('/api/v1/wishlist', wishlistRoutes);
app.use('/api/v1/rooms', roomRoutes);
app.use('/api/v1/privacy-policy', policyRoutes);
app.use('/api/v1/cancellation-policy', cancellationPolicyRoutes);
app.use('/api/v1/register-as-owner', ownerRequestRoutes);
app.use('/api/v1/maps', mapsRoutes);
app.use('/api/v1/reviews', reviewRoutes);
app.use('/api/v1/conversations', chatRoutes);

// Admin APIs
app.use('/api/v1/admin/auth', adminAuthRoutes);
app.use('/api/v1/admin/onboarding', adminOnboardingRoutes);
app.use('/api/v1/admin/users', adminUserRoutes);
app.use('/api/v1/admin/categories', adminCategoryRoutes);
app.use('/api/v1/admin/sections', adminSectionRoutes);
app.use('/api/v1/admin/banners', adminBannerRoutes);
app.use('/api/v1/admin/flashsale', adminFlashsaleRoutes);
app.use('/api/v1/admin/advertisements', adminAdvertisementRoutes);
app.use('/api/v1/admin/countries', adminCountryRoutes);
app.use('/api/v1/admin/cities', adminCityRoutes);
app.use('/api/v1/admin/regions', adminRegionRoutes);
app.use('/api/v1/admin/unit-types', adminUnitTypeRoutes);
app.use('/api/v1/admin/bookings', adminBookingRoutes);
app.use('/api/v1/admin/beds24', adminBeds24Routes);
app.use('/api/v1/admin/payment-methods', adminPaymentMethodRoutes);
app.use('/api/v1/admin/notifications', adminNotificationRoutes);
app.use('/api/v1/admin/privacy-policy', adminPolicyRoutes);
app.use('/api/v1/admin/cancellation-policy', adminCancellationPolicyRoutes);
app.use('/api/v1/admin/register-as-owner', adminOwnerRequestRoutes);
app.use('/api/v1/admin/reviews', adminReviewRoutes);
app.use('/api/v1/admin/conversations', adminChatRoutes);

app.get(['/add-advertise', '/add-advertise/'], (_req, res) => {
    res.sendFile(path.join(__dirname, '..', 'add-advertise', 'index.html'));
});

app.use('/tickets', express.static(path.join(__dirname, '..', 'tickets'), staticAssetOptions));
app.get(['/tickets', '/tickets/', '/dream-park', '/dream-park/'], (_req, res) => {
    res.sendFile(path.join(__dirname, '..', 'tickets', 'index.html'));
});

app.get(['/privacy-policy', '/privacy', '/policy'], renderPrivacyPage);

// Root Route - Serves Luxury Landing Page or JSON Healthcheck
app.get(['/', '/index.html'], (req, res) => {
    if (req.query.format === 'json' || (req.headers.accept && req.headers.accept.includes('application/json') && !req.headers.accept.includes('text/html'))) {
        return SuccessResponse.ok(res, {
            message: 'API is running successfully',
        });
    }
    return res.sendFile(path.join(__dirname, '..', 'landing', 'index.html'));
});

app.all('*splat', (req, _res, next) => {
    next(new APIError('errors.routeNotFound', 404, { url: req.originalUrl }));
});

app.use(globalErrorHandler);

const PORT = process.env.PORT || 3000;

console.log('BEFORE APP LISTEN');
console.log('Attempting to listen on port:', PORT);

const server = app.listen(PORT, () => {
    console.log(`KUBA SERVER STARTED ON PORT ${PORT}`);
    console.log(`Server running in ${process.env.NODE_ENV} mode`);
    console.log('DB_URI exists:', Boolean(process.env.DB_URI));
    console.log(`Admin Dashboard available at: http://localhost:${PORT}/admin`);
});

server.on('error', (error) => {
    console.error('KUBA SERVER LISTEN ERROR:', error.stack || error);
});

process.on('unhandledRejection', (error) => {
    console.error('UNHANDLED REJECTION:', error?.stack || error);

    server.close(() => {
        process.exit(1);
    });
});

process.on('uncaughtException', (error) => {
    console.error('UNCAUGHT EXCEPTION:', error.stack || error);
    process.exit(1);
});

module.exports = app;
