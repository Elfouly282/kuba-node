const path = require('path');
const dns = require('dns');
try {
    dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (_) {}

const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '..', 'config.env') });

const mongoose = require('mongoose');
const jwt = require('jsonwebtoken');

// Import app
const app = require('../src/server');

const runTests = async () => {
    console.log('--- STARTING KUBA BANNERS & CATEGORIES API TESTS ---');

    // Generate valid admin token
    const token = jwt.sign(
        { id: '660000000000000000000001', role: 'admin', email: 'admin@kuba-app.com' },
        process.env.JWT_SECRET || 'kuba_secret_key_jwt_default',
        { expiresIn: '1d' }
    );

    const http = require('http');
    const server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, resolve));
    const port = server.address().port;
    const baseUrl = `http://localhost:${port}`;
    console.log(`Test server running on ${baseUrl}`);

    // Helper for requests
    const request = async (urlPath, options = {}) => {
        const headers = options.headers || {};
        if (options.token) {
            headers['Authorization'] = `Bearer ${options.token}`;
        }
        if (options.json) {
            headers['Content-Type'] = 'application/json';
            options.body = JSON.stringify(options.json);
        }

        const res = await fetch(`${baseUrl}${urlPath}`, {
            method: options.method || 'GET',
            headers,
            body: options.body,
        });

        const data = await res.json().catch(() => ({}));
        return { status: res.status, ok: res.ok, data };
    };

    try {
        // ─── 1. CATEGORIES TESTS ──────────────────────────────────────────────
        console.log('\n[1] Testing GET /api/v1/sections...');
        let getSections = await request('/api/v1/sections');
        for (let attempt = 0; attempt < 10 && (!getSections.data?.results || getSections.data?.dbConnected === false); attempt += 1) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            getSections = await request('/api/v1/sections');
        }
        console.log(`GET /api/v1/sections -> Status: ${getSections.status}, Count: ${getSections.data.results}`);
        if (getSections.status !== 200 || !Array.isArray(getSections.data.data.sections) || !getSections.data.data.sections.length) {
            throw new Error('Sections list test failed');
        }
        const staySection = getSections.data.data.sections.find((section) => /stay|سكن/i.test(`${section.name} ${section.nameAr || ''}`))
            || getSections.data.data.sections[0];
        const sectionId = staySection.id || staySection._id;

        console.log('\n[1b] Testing GET /api/v1/categories...');
        const getCats = await request('/api/v1/categories');
        console.log(`GET /api/v1/categories -> Status: ${getCats.status}, Count: ${getCats.data.results}`);
        if (getCats.status !== 200 || !Array.isArray(getCats.data.data.categories)) {
            throw new Error('Categories list test failed');
        }

        console.log('\n[2] Testing POST /api/v1/admin/categories (Create)...');
        const createCat = await request('/api/v1/admin/categories', {
            method: 'POST',
            token,
            json: {
                name: 'منتجعات سياحية فاخرة',
                image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800',
                section: sectionId,
            },
        });
        console.log(`POST /api/v1/admin/categories -> Status: ${createCat.status}, Message: ${createCat.data.message}`);
        if (createCat.status !== 201 || !createCat.data.data.category.id) {
            throw new Error(`Create category failed: ${JSON.stringify(createCat.data)}`);
        }
        const createdCatId = createCat.data.data.category.id;
        console.log(`Created Category ID: ${createdCatId}, Name: ${createCat.data.data.category.name}`);

        console.log('\n[3] Testing GET /api/v1/categories/:id...');
        const getOneCat = await request(`/api/v1/categories/${createdCatId}`);
        console.log(`GET /api/v1/categories/:id -> Status: ${getOneCat.status}, Name: ${getOneCat.data.data?.category?.name}`);
        if (getOneCat.status !== 200 || getOneCat.data.data.category.id !== createdCatId) {
            throw new Error('Get one category failed');
        }
        const linkedSectionId = getOneCat.data.data.category.section?.id
            || getOneCat.data.data.category.section?._id
            || getOneCat.data.data.category.section;
        if (String(linkedSectionId) !== String(sectionId)) {
            throw new Error('Category was not linked to the selected section');
        }

        console.log('\n[4] Testing PATCH /api/v1/admin/categories/:id (Update)...');
        const updateCat = await request(`/api/v1/admin/categories/${createdCatId}`, {
            method: 'PATCH',
            token,
            json: {
                name: 'منتجعات وقرى سياحية محدثة',
            },
        });
        console.log(`PATCH /api/v1/admin/categories/:id -> Status: ${updateCat.status}, New Name: ${updateCat.data.data?.category?.name}`);
        if (updateCat.status !== 200 || !updateCat.data.data?.category?.name) {
            throw new Error('Update category failed');
        }
        const updatedSectionId = updateCat.data.data.category.section?.id
            || updateCat.data.data.category.section?._id
            || updateCat.data.data.category.section;
        if (String(updatedSectionId) !== String(sectionId)) {
            throw new Error('Updated category lost its section');
        }

        // ─── 2. ADVERTISEMENTS & BANNERS TESTS ─────────────────────────────────
        console.log('\n[5] Testing GET /api/v1/advertisements...');
        const getAds = await request('/api/v1/advertisements');
        console.log(`GET /api/v1/advertisements -> Status: ${getAds.status}, Count: ${getAds.data.results}`);
        if (getAds.status !== 200 || getAds.data.results === 0) {
            throw new Error('No advertisements found to link to banner');
        }
        const validAdId = getAds.data.data.advertisements[0].id || getAds.data.data.advertisements[0]._id;
        console.log(`Using valid Advertisement ID: ${validAdId}`);

        console.log('\n[6] Testing POST /api/v1/admin/banners with NON-EXISTENT advertisementId...');
        const invalidAdId = new mongoose.Types.ObjectId().toString();
        const createBannerFail = await request('/api/v1/admin/banners', {
            method: 'POST',
            token,
            json: {
                advertisementId: invalidAdId,
                image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200',
            },
        });
        console.log(`POST /api/v1/admin/banners (non-existent ad) -> Status: ${createBannerFail.status}, Error: ${createBannerFail.data.message}`);
        if (createBannerFail.status !== 404) {
            throw new Error('Expected 404 for non-existent advertisementId');
        }

        console.log('\n[7] Testing POST /api/v1/admin/banners with VALID advertisementId and position center...');
        const createBannerSuccess = await request('/api/v1/admin/banners', {
            method: 'POST',
            token,
            json: {
                advertisementId: validAdId,
                position: 'center',
                image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200',
            },
        });
        console.log(`POST /api/v1/admin/banners -> Status: ${createBannerSuccess.status}, Message: ${createBannerSuccess.data.message}`);
        if (createBannerSuccess.status !== 201 || !createBannerSuccess.data.data?.banner?.id) {
            throw new Error(`Create banner failed: ${JSON.stringify(createBannerSuccess.data)}`);
        }
        const createdBanner = createBannerSuccess.data.data.banner;
        console.log('Created Banner Object:', JSON.stringify(createdBanner, null, 2));

        if (createdBanner.position !== 'center') {
            throw new Error(`Expected position to be center, got ${createdBanner.position}`);
        }
        if (createdBanner.linkType !== 'advertisement' || createdBanner.clickable !== true) {
            throw new Error(`Expected default advertisement link, got ${JSON.stringify({ linkType: createdBanner.linkType, clickable: createdBanner.clickable })}`);
        }

        // Test invalid position rejection
        const invalidPosRes = await request('/api/v1/admin/banners', {
            method: 'POST',
            token,
            json: {
                advertisementId: validAdId,
                position: 'diagonal',
                image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200',
            },
        });
        console.log(`POST /api/v1/admin/banners with invalid position -> Status: ${invalidPosRes.status}`);
        if (invalidPosRes.status !== 400) {
            throw new Error('Expected 400 for invalid position');
        }

        // Verify banner contains ONLY allowed fields
        const bannerKeys = Object.keys(createdBanner).sort();
        console.log('Banner fields in response:', bannerKeys);
        if (bannerKeys.includes('title') || bannerKeys.includes('description') || bannerKeys.includes('price')) {
            throw new Error('Banner response contains duplicated advertisement fields!');
        }

        const createdBannerId = createdBanner.id;

        console.log('\n[8] Testing GET /api/v1/banners with position filter...');
        const getBannersCenter = await request('/api/v1/banners?position=center');
        console.log(`GET /api/v1/banners?position=center -> Status: ${getBannersCenter.status}, Count: ${getBannersCenter.data.results}`);
        if (getBannersCenter.status !== 200 || !Array.isArray(getBannersCenter.data.data.banners)) {
            throw new Error('Get banners list with position=center failed');
        }
        const hasCenter = getBannersCenter.data.data.banners.some(b => b.id === createdBannerId && b.position === 'center');
        if (!hasCenter) {
            throw new Error('Created banner not found in position=center query');
        }

        console.log('\n[9] Testing GET /api/v1/banners/:id...');
        const getOneBanner = await request(`/api/v1/banners/${createdBannerId}`);
        console.log(`GET /api/v1/banners/:id -> Status: ${getOneBanner.status}, adId: ${getOneBanner.data.data?.banner?.advertisementId}, pos: ${getOneBanner.data.data?.banner?.position}`);
        if (getOneBanner.status !== 200 || getOneBanner.data.data.banner.id !== createdBannerId) {
            throw new Error('Get one banner failed');
        }

        console.log('\n[10] Testing PATCH /api/v1/admin/banners/:id (Update image and position to bottom)...');
        const updateBanner = await request(`/api/v1/admin/banners/${createdBannerId}`, {
            method: 'PATCH',
            token,
            json: {
                position: 'bottom',
                image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=1200',
            },
        });
        console.log(`PATCH /api/v1/admin/banners/:id -> Status: ${updateBanner.status}, New Image: ${updateBanner.data.data?.banner?.image}, New Pos: ${updateBanner.data.data?.banner?.position}`);
        if (updateBanner.status !== 200 || updateBanner.data.data.banner.position !== 'bottom') {
            throw new Error('Update banner position failed');
        }

        console.log('\n[10b] Testing POST /api/v1/admin/banners with linkType page...');
        const createPageBanner = await request('/api/v1/admin/banners', {
            method: 'POST',
            token,
            json: {
                linkType: 'page',
                targetPage: 'explore',
                position: 'top',
                image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200',
            },
        });
        console.log(`POST page banner -> Status: ${createPageBanner.status}, linkType: ${createPageBanner.data.data?.banner?.linkType}, targetPage: ${createPageBanner.data.data?.banner?.targetPage}`);
        if (createPageBanner.status !== 201 || createPageBanner.data.data?.banner?.linkType !== 'page' || createPageBanner.data.data?.banner?.targetPage !== 'explore') {
            throw new Error(`Create page banner failed: ${JSON.stringify(createPageBanner.data)}`);
        }
        if (createPageBanner.data.data.banner.advertisementId) {
            throw new Error('Page banner should not keep an advertisementId');
        }
        const pageBannerId = createPageBanner.data.data.banner.id;

        const publicPageBanner = await request(`/api/v1/banners/${pageBannerId}`);
        if (publicPageBanner.status !== 200 || publicPageBanner.data.data?.banner?.targetPage !== 'explore') {
            throw new Error('Public GET for page banner failed');
        }

        console.log('\n[10c] Testing POST /api/v1/admin/banners with linkType none...');
        const createDisplayBanner = await request('/api/v1/admin/banners', {
            method: 'POST',
            token,
            json: {
                linkType: 'none',
                position: 'bottom',
                image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200',
            },
        });
        console.log(`POST display-only banner -> Status: ${createDisplayBanner.status}, clickable: ${createDisplayBanner.data.data?.banner?.clickable}`);
        if (createDisplayBanner.status !== 201 || createDisplayBanner.data.data?.banner?.linkType !== 'none' || createDisplayBanner.data.data?.banner?.clickable !== false) {
            throw new Error(`Create display-only banner failed: ${JSON.stringify(createDisplayBanner.data)}`);
        }
        const displayBannerId = createDisplayBanner.data.data.banner.id;

        const invalidPageRes = await request('/api/v1/admin/banners', {
            method: 'POST',
            token,
            json: {
                linkType: 'page',
                targetPage: 'unknown_screen',
                image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=1200',
            },
        });
        if (invalidPageRes.status !== 400) {
            throw new Error('Expected 400 for invalid banner page');
        }

        const switchToPage = await request(`/api/v1/admin/banners/${createdBannerId}`, {
            method: 'PATCH',
            token,
            json: {
                linkType: 'page',
                targetPage: 'all_services',
            },
        });
        if (switchToPage.status !== 200 || switchToPage.data.data?.banner?.targetPage !== 'all_services' || switchToPage.data.data?.banner?.advertisementId) {
            throw new Error(`Switching banner to all_services failed: ${JSON.stringify(switchToPage.data)}`);
        }

        console.log('\n[11] Testing DELETE /api/v1/admin/banners/:id (Delete)...');
        const deleteBannerRes = await request(`/api/v1/admin/banners/${createdBannerId}`, {
            method: 'DELETE',
            token,
        });
        console.log(`DELETE /api/v1/admin/banners/:id -> Status: ${deleteBannerRes.status}, Message: ${deleteBannerRes.data.message}`);
        if (deleteBannerRes.status !== 200) {
            throw new Error('Delete banner failed');
        }

        for (const extraId of [pageBannerId, displayBannerId]) {
            const extraDelete = await request(`/api/v1/admin/banners/${extraId}`, {
                method: 'DELETE',
                token,
            });
            if (extraDelete.status !== 200) {
                throw new Error(`Delete extra banner ${extraId} failed`);
            }
        }

        console.log('\n[12] Testing DELETE /api/v1/admin/categories/:id (Delete)...');
        const deleteCatRes = await request(`/api/v1/admin/categories/${createdCatId}`, {
            method: 'DELETE',
            token,
        });
        console.log(`DELETE /api/v1/admin/categories/:id -> Status: ${deleteCatRes.status}, Message: ${deleteCatRes.data.message}`);
        if (deleteCatRes.status !== 200) {
            throw new Error('Delete category failed');
        }

        console.log('\nALL 12 TESTS PASSED PERFECTLY!');
        server.close();
        process.exit(0);
    } catch (err) {
        console.error('\nTEST FAILED WITH ERROR:', err.message);
        server.close();
        process.exit(1);
    }
};

runTests();
