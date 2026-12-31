const dns = require('dns');
try {
    dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (_) { }

const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
require('dotenv').config({ path: path.join(__dirname, '..', 'config.env') });

const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const dbConnection = require('../src/config/database');
const { getUploadsRoot } = require('../src/config/uploadsPath');
const { i18nMiddleware } = require('../utils/i18n');
const { localizeResponseMiddleware } = require('../utils/localize');
const globalErrorHandler = require('./middleware/errorMiddleware');
const APIError = require('./utils/apiError');

const authRoutes = require('./features/auth/routes/authRoutes');
const onboardingRoutes = require('./features/onboarding/routes/onboardingRoutes');
const userRoutes = require('./features/users/routes/userRoutes');
const categoryRoutes = require('./features/categories/routes/categoryRoutes');
const sectionRoutes = require('./features/sections/routes/sectionRoutes');
const publicSectionRoutes = require('../src/features/sections/routes/sectionRoutes');
const bannerRoutes = require('./features/banners/routes/bannerRoutes');
const flashsaleRoutes = require('./features/flashsale/routes/flashsaleRoutes');
const advertisementRoutes = require('./features/advertisements/routes/advertisementRoutes');
const searchRoutes = require('../src/features/search/routes/searchRoutes');
const countryRoutes = require('./features/countries/routes/countryRoutes');
const cityRoutes = require('./features/cities/routes/cityRoutes');
const regionRoutes = require('./features/regions/routes/regionRoutes');
const unitTypeRoutes = require('./features/unit-types/routes/unitTypeRoutes');
const bookingRoutes = require('./features/bookings/routes/bookingRoutes');
const policyRoutes = require('./features/policies/routes/policyRoutes');
const cancellationPolicyRoutes = require('./features/policies/routes/cancellationPolicyRoutes');
const notificationRoutes = require('./features/notifications/routes/notificationRoutes');
const { renderPrivacyPage } = require('../src/features/policies/controllers/policyController');
const mapsRoutes = require('../src/features/maps/routes/mapsRoutes');
const roomRoutes = require('../src/features/rooms/routes/roomRoutes');
const reviewRoutes = require('../src/features/reviews/routes/reviewRoutes');
const chatRoutes = require('../src/features/chat/routes/chatRoutes');
const adminReviewRoutes = require('./features/reviews/routes/reviewRoutes');
const adminChatRoutes = require('./features/chat/routes/chatRoutes');

dbConnection();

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

// Serve Dashboard UI
app.get('/admin', (_req, res) => res.sendFile(path.join(__dirname, '..', 'dashboard', 'index.html')));
app.get('/admin/', (_req, res) => res.sendFile(path.join(__dirname, '..', 'dashboard', 'index.html')));
app.use('/admin', express.static(path.join(__dirname, '..', 'dashboard'), staticAssetOptions));
app.use('/dashboard', express.static(path.join(__dirname, '..', 'dashboard'), staticAssetOptions));

// Admin APIs
app.use('/api/v1/admin/auth', authRoutes);
app.use('/api/v1/admin/onboarding', onboardingRoutes);
app.use('/api/v1/admin/users', userRoutes);
app.use('/api/v1/admin/categories', categoryRoutes);
app.use('/api/v1/admin/sections', sectionRoutes);
app.use('/api/v1/admin/banners', bannerRoutes);
app.use('/api/v1/admin/flashsale', flashsaleRoutes);
app.use('/api/v1/admin/advertisements', advertisementRoutes);
app.use('/api/v1/admin/countries', countryRoutes);
app.use('/api/v1/admin/cities', cityRoutes);
app.use('/api/v1/admin/regions', regionRoutes);
app.use('/api/v1/admin/unit-types', unitTypeRoutes);
app.use('/api/v1/admin/bookings', bookingRoutes);
app.use('/api/v1/admin/privacy-policy', policyRoutes);
app.use('/api/v1/admin/cancellation-policy', cancellationPolicyRoutes);
app.use('/api/v1/admin/notifications', notificationRoutes);
app.use('/api/v1/admin/reviews', adminReviewRoutes);
app.use('/api/v1/admin/conversations', adminChatRoutes);

app.get(['/privacy-policy', '/privacy', '/policy'], renderPrivacyPage);

// Mirror routes under client-style paths for dashboard convenience
app.use('/api/v1/categories', categoryRoutes);
app.use('/api/v1/sections', publicSectionRoutes);
app.use('/api/v1/banners', bannerRoutes);
app.use('/api/v1/flashsale', flashsaleRoutes);
app.use('/api/v1/search', searchRoutes);
app.use('/api/v1/advertisements', advertisementRoutes);
app.use('/api/v1/rooms', roomRoutes);
app.use('/api/v1/admin/rooms', roomRoutes);
app.use('/api/v1/countries', countryRoutes);
app.use('/api/v1/cities', cityRoutes);
app.use('/api/v1/regions', regionRoutes);
app.use('/api/v1/unit-types', unitTypeRoutes);
app.use('/api/v1/bookings', bookingRoutes);
app.use('/api/v1/maps', mapsRoutes);
app.use('/api/v1/reviews', reviewRoutes);
app.use('/api/v1/conversations', chatRoutes);

app.get('/', (_req, res) => {
    res.redirect('/admin');
});

app.get('/api-status', (_req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'Admin API is running successfully',
    });
});

app.all('*splat', (req, _res, next) => {
    next(new APIError('errors.routeNotFound', 404, { url: req.originalUrl }));
});

app.use(globalErrorHandler);

const PORT = process.env.ADMIN_PORT || 3001;

const server = app.listen(PORT, () => {
    console.log(`ADMIN SERVER STARTED ON PORT ${PORT}`);
    console.log(`Admin Server running in ${process.env.NODE_ENV} mode`);
});

server.on('error', (error) => {
    console.error('ADMIN SERVER LISTEN ERROR:', error.stack || error);
});

process.on('unhandledRejection', (error) => {
    console.error('ADMIN UNHANDLED REJECTION:', error?.stack || error);
    server.close(() => {
        process.exit(1);
    });
});

process.on('uncaughtException', (error) => {
    console.error('ADMIN UNCAUGHT EXCEPTION:', error.stack || error);
    process.exit(1);
});

module.exports = app;
