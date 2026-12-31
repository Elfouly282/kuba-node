const path = require('path');
const dns = require('dns');
try {
    dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']);
} catch (_) {}

const dotenv = require('dotenv');
dotenv.config({ path: path.join(__dirname, '..', 'config.env') });

const jwt = require('jsonwebtoken');
const app = require('../src/server');

const runTests = async () => {
    const token = jwt.sign(
        { id: '660000000000000000000001', role: 'admin', email: 'admin@kuba-app.com' },
        process.env.JWT_SECRET || 'kuba_secret_key_jwt_default',
        { expiresIn: '1d' }
    );

    const http = require('http');
    const server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, resolve));
    const baseUrl = `http://localhost:${server.address().port}`;

    const request = async (urlPath, options = {}) => {
        const headers = options.headers || {};
        if (options.token) headers.Authorization = `Bearer ${options.token}`;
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
        return { status: res.status, data };
    };

    let sectionId = null;
    let flashAdId = null;
    let previousFlash = null;

    try {
        let citiesRes = await request('/api/v1/cities');
        for (let attempt = 0; attempt < 10 && (!citiesRes.data?.data?.cities?.length); attempt += 1) {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            citiesRes = await request('/api/v1/cities');
        }
        const cities = citiesRes.data?.data?.cities || [];
        if (cities.length < 2) throw new Error('Need at least two cities to test place filters');
        const cityA = cities[0].id || cities[0]._id;
        const cityB = cities[1].id || cities[1]._id;

        const created = await request('/api/v1/admin/sections', {
            method: 'POST',
            token,
            json: {
                name: 'Place Filter Section',
                nameAr: 'قسم فلتر المكان',
                city: cityA,
                order: 99,
            },
        });
        if (created.status !== 201 || !created.data?.data?.section?.id) {
            throw new Error(`Create targeted section failed: ${JSON.stringify(created.data)}`);
        }
        sectionId = created.data.data.section.id;

        const forCityA = await request(`/api/v1/sections?city=${cityA}`);
        const forCityB = await request(`/api/v1/sections?city=${cityB}`);
        const unfiltered = await request('/api/v1/sections');
        const inA = (forCityA.data?.data?.sections || []).some((section) => section.id === sectionId);
        const inB = (forCityB.data?.data?.sections || []).some((section) => section.id === sectionId);
        const inAll = (unfiltered.data?.data?.sections || []).some((section) => section.id === sectionId);
        if (!inA || inB || !inAll) {
            throw new Error(`Section place filter failed: cityA=${inA} cityB=${inB} all=${inAll}`);
        }

        const adsRes = await request('/api/v1/advertisements');
        const listed = (adsRes.data?.data?.advertisements || [])[0];
        if (!listed) throw new Error('No advertisement available for flash sale place test');
        flashAdId = listed.id || listed._id;
        const adRes = await request(`/api/v1/admin/advertisements/${flashAdId}`, { token });
        const ad = adRes.data?.data?.advertisement || listed;
        previousFlash = {
            isFlashSale: ad.isFlashSale === true,
            flashSaleCity: ad.flashSaleCity?.id || ad.flashSaleCity || null,
            flashSaleRegion: ad.flashSaleRegion?.id || ad.flashSaleRegion || null,
        };

        const marked = await request(`/api/v1/admin/advertisements/${flashAdId}`, {
            method: 'PATCH',
            token,
            json: { isFlashSale: true, flashSaleCity: cityA, flashSaleRegion: null },
        });
        if (marked.status !== 200) {
            throw new Error(`Mark flash sale failed: ${JSON.stringify(marked.data)}`);
        }

        const flashA = await request(`/api/v1/flashsale?city=${cityA}&limit=100`);
        const flashB = await request(`/api/v1/flashsale?city=${cityB}&limit=100`);
        const flashAll = await request('/api/v1/flashsale?limit=100');
        const dealInA = (flashA.data?.data?.flashsale || []).some((deal) => deal.id === flashAdId);
        const dealInB = (flashB.data?.data?.flashsale || []).some((deal) => deal.id === flashAdId);
        const dealInAll = (flashAll.data?.data?.flashsale || []).some((deal) => deal.id === flashAdId);
        if (!dealInA || dealInB || !dealInAll) {
            throw new Error(`Flash sale place filter failed: cityA=${dealInA} cityB=${dealInB} all=${dealInAll}`);
        }

        const cleared = await request(`/api/v1/admin/advertisements/${flashAdId}`, {
            method: 'PATCH',
            token,
            json: { flashSaleCity: null, flashSaleRegion: null },
        });
        if (cleared.status !== 200) throw new Error('Clearing flash sale city failed');
        const flashBAfterClear = await request(`/api/v1/flashsale?city=${cityB}&limit=100`);
        const globalDeal = (flashBAfterClear.data?.data?.flashsale || []).some((deal) => deal.id === flashAdId);
        if (!globalDeal) throw new Error('Flash sale with no city should appear in every city');

        console.log('PLACE FILTER TESTS PASSED');
    } catch (err) {
        console.error('PLACE FILTER TESTS FAILED:', err.message);
        process.exitCode = 1;
    } finally {
        if (sectionId) {
            await request(`/api/v1/admin/sections/${sectionId}`, { method: 'DELETE', token });
        }
        if (flashAdId && previousFlash) {
            await request(`/api/v1/admin/advertisements/${flashAdId}`, {
                method: 'PATCH',
                token,
                json: previousFlash,
            });
        }
        server.close();
        process.exit(process.exitCode || 0);
    }
};

runTests();
