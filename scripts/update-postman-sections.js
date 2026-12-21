const fs = require('fs');
const path = require('path');

const postmanDir = path.join(__dirname, '..', 'postman');

const readJson = (file) => JSON.parse(fs.readFileSync(path.join(postmanDir, file), 'utf8'));
const writeJson = (file, data) => {
    fs.writeFileSync(path.join(postmanDir, file), `${JSON.stringify(data, null, 2)}\n`);
};

const upsertVariable = (collection, variable) => {
    collection.variable = collection.variable || [];
    const index = collection.variable.findIndex((item) => item.key === variable.key);
    if (index >= 0) collection.variable[index] = { ...collection.variable[index], ...variable };
    else collection.variable.push(variable);
};

const findFolder = (collection, name) => (collection.item || []).find((item) => item.name === name);

const client = readJson('Kuba.postman_collection.json');
upsertVariable(client, {
    key: 'sectionId',
    value: '',
    type: 'string',
    description: 'Section ID. Saved automatically after Get All Sections.',
});
upsertVariable(client, {
    key: 'categoryId',
    value: '',
    type: 'string',
    description: 'Category ID. Saved automatically after Get All Categories.',
});

const home = findFolder(client, 'Home');
if (home) {
    home.item = home.item.filter((item) => !['Get All Sections', 'Get One Section', 'Get Categories By Section', 'Get One Category'].includes(item.name));
    const categoriesIndex = home.item.findIndex((item) => item.name === 'Get All Categories');
    const sectionRequests = [
        {
            name: 'Get All Sections',
            request: {
                method: 'GET',
                header: [],
                url: {
                    raw: '{{baseUrl}}/sections',
                    host: ['{{baseUrl}}'],
                    path: ['sections'],
                },
                description: 'Returns the main sections such as Stay & Accommodation and Entertainment & Trips. Each section includes its nested categories.',
            },
            event: [
                {
                    listen: 'test',
                    script: {
                        type: 'text/javascript',
                        exec: [
                            'const res = pm.response.json();',
                            'const list = res.data && res.data.sections;',
                            'pm.test("sections array", () => pm.expect(Array.isArray(list)).to.eql(true));',
                            'const first = Array.isArray(list) ? list[0] : null;',
                            'if (first) {',
                            '  const id = first.id || first._id;',
                            '  if (id) pm.collectionVariables.set("sectionId", String(id));',
                            '}',
                        ],
                    },
                },
            ],
        },
        {
            name: 'Get One Section',
            request: {
                method: 'GET',
                header: [],
                url: {
                    raw: '{{baseUrl}}/sections/:id',
                    host: ['{{baseUrl}}'],
                    path: ['sections', ':id'],
                    variable: [
                        {
                            key: 'id',
                            value: '{{sectionId}}',
                            description: 'Section ObjectId',
                        },
                    ],
                },
                description: 'Returns one section with the categories that belong to it.',
            },
        },
        {
            name: 'Get Categories By Section',
            request: {
                method: 'GET',
                header: [],
                url: {
                    raw: '{{baseUrl}}/categories?section={{sectionId}}',
                    host: ['{{baseUrl}}'],
                    path: ['categories'],
                    query: [
                        {
                            key: 'section',
                            value: '{{sectionId}}',
                            description: 'Return only categories that belong to this section.',
                        },
                    ],
                },
                description: 'Returns categories filtered by section. Each category includes its section object.',
            },
        },
        {
            name: 'Get One Category',
            request: {
                method: 'GET',
                header: [],
                url: {
                    raw: '{{baseUrl}}/categories/:id',
                    host: ['{{baseUrl}}'],
                    path: ['categories', ':id'],
                    variable: [
                        {
                            key: 'id',
                            value: '{{categoryId}}',
                            description: 'Category ObjectId',
                        },
                    ],
                },
                description: 'Returns one category with its linked section.',
            },
        },
    ];

    const categoriesRequest = home.item[categoriesIndex];
    if (categoriesRequest) {
        categoriesRequest.request.description = 'Returns all active categories with full image URLs. Each category includes its parent section. Optional query: section.';
        categoriesRequest.request.url.query = [
            {
                key: 'section',
                value: '{{sectionId}}',
                description: 'Optional. Filter categories by section id.',
                disabled: true,
            },
        ];
        categoriesRequest.event = [
            {
                listen: 'test',
                script: {
                    type: 'text/javascript',
                    exec: [
                        'const res = pm.response.json();',
                        'const list = res.data && res.data.categories;',
                        'const first = Array.isArray(list) ? list[0] : null;',
                        'if (first) {',
                        '  const id = first.id || first._id;',
                        '  if (id) pm.collectionVariables.set("categoryId", String(id));',
                        '  const sectionId = first.section && (first.section.id || first.section._id || first.section);',
                        '  if (sectionId && !pm.collectionVariables.get("sectionId")) pm.collectionVariables.set("sectionId", String(sectionId));',
                        '}',
                    ],
                },
            },
        ];
    }

    home.item.splice(Math.max(categoriesIndex, 0), 0, ...sectionRequests);
}

const ads = findFolder(client, 'Advertisements');
if (ads) {
    ads.item.forEach((item) => {
        const query = item.request?.url?.query;
        if (!Array.isArray(query)) return;
        if (query.some((entry) => entry.key === 'section')) return;
        const categoryIndex = query.findIndex((entry) => entry.key === 'category');
        if (categoryIndex < 0) return;
        query.splice(categoryIndex, 0, {
            key: 'section',
            value: '{{sectionId}}',
            description: 'Optional. One section id, or several separated by commas. Returns listings in any category that belongs to those sections.',
            disabled: true,
        });
    });
}

writeJson('Kuba.postman_collection.json', client);

const admin = readJson('Kuba_Admin.postman_collection.json');
upsertVariable(admin, {
    key: 'sectionId',
    value: '',
    type: 'string',
    description: 'Section ID. Saved automatically after List Sections.',
});

admin.item = (admin.item || []).filter((item) => item.name !== 'Sections');
const categoriesFolderIndex = admin.item.findIndex((item) => item.name === 'Categories');
const sectionsFolder = {
    name: 'Sections',
    description: 'الأقسام الرئيسية مثل السكن والإقامة والترفيه والرحلات. الكتابة requireAdmin.',
    item: [
        {
            name: 'List Sections',
            request: {
                method: 'GET',
                header: [],
                url: {
                    raw: '{{baseUrl}}/admin/sections',
                    host: ['{{baseUrl}}'],
                    path: ['admin', 'sections'],
                },
                description: 'كل الأقسام مع التصنيفات التابعة لكل قسم.',
            },
            event: [
                {
                    listen: 'test',
                    script: {
                        type: 'text/javascript',
                        exec: [
                            'const res = pm.response.json();',
                            'const list = res.data && res.data.sections;',
                            'const first = Array.isArray(list) ? list[0] : null;',
                            'if (first) {',
                            '  const id = first.id || first._id;',
                            '  if (id) pm.collectionVariables.set("sectionId", String(id));',
                            '}',
                        ],
                    },
                },
            ],
        },
        {
            name: 'Get One Section',
            request: {
                method: 'GET',
                header: [],
                url: {
                    raw: '{{baseUrl}}/admin/sections/:id',
                    host: ['{{baseUrl}}'],
                    path: ['admin', 'sections', ':id'],
                    variable: [{ key: 'id', value: '{{sectionId}}' }],
                },
                description: '',
            },
        },
        {
            name: 'Create Section (JSON)',
            request: {
                method: 'POST',
                header: [{ key: 'Content-Type', value: 'application/json' }],
                url: {
                    raw: '{{baseUrl}}/admin/sections',
                    host: ['{{baseUrl}}'],
                    path: ['admin', 'sections'],
                },
                description: 'الصورة اختيارية. الاسم مطلوب.',
                body: {
                    mode: 'raw',
                    raw: '{\n  "name": "Stay & Accommodation",\n  "nameAr": "السكن والإقامة",\n  "order": 1,\n  "active": true\n}',
                    options: { raw: { language: 'json' } },
                },
            },
            event: [
                {
                    listen: 'test',
                    script: {
                        type: 'text/javascript',
                        exec: [
                            'const res = pm.response.json();',
                            'const section = res.data && res.data.section;',
                            'const id = section && (section.id || section._id);',
                            'if (id) pm.collectionVariables.set("sectionId", String(id));',
                        ],
                    },
                },
            ],
        },
        {
            name: 'Create Section (file)',
            request: {
                method: 'POST',
                header: [],
                url: {
                    raw: '{{baseUrl}}/admin/sections',
                    host: ['{{baseUrl}}'],
                    path: ['admin', 'sections'],
                },
                description: '',
                body: {
                    mode: 'formdata',
                    formdata: [
                        { key: 'name', value: 'Entertainment & Trips', type: 'text' },
                        { key: 'nameAr', value: 'الترفيه والرحلات', type: 'text' },
                        { key: 'image', type: 'file', src: [] },
                    ],
                },
            },
        },
        {
            name: 'Update Section',
            request: {
                method: 'PATCH',
                header: [{ key: 'Content-Type', value: 'application/json' }],
                url: {
                    raw: '{{baseUrl}}/admin/sections/:id',
                    host: ['{{baseUrl}}'],
                    path: ['admin', 'sections', ':id'],
                    variable: [{ key: 'id', value: '{{sectionId}}' }],
                },
                description: '',
                body: {
                    mode: 'raw',
                    raw: '{\n  "nameAr": "السكن والإقامة",\n  "active": true\n}',
                    options: { raw: { language: 'json' } },
                },
            },
        },
        {
            name: 'Delete Section',
            request: {
                method: 'DELETE',
                header: [],
                url: {
                    raw: '{{baseUrl}}/admin/sections/:id',
                    host: ['{{baseUrl}}'],
                    path: ['admin', 'sections', ':id'],
                    variable: [{ key: 'id', value: '{{sectionId}}' }],
                },
                description: 'الحذف يتم فقط لو القسم فاضي من التصنيفات.',
            },
        },
    ],
};

admin.item.splice(categoriesFolderIndex >= 0 ? categoriesFolderIndex : admin.item.length, 0, sectionsFolder);

const categoriesFolder = findFolder(admin, 'Categories');
if (categoriesFolder) {
    categoriesFolder.description = 'التصنيفات التابعة لقسم. الكتابة requireAdmin. لازم تبعت section عند الإنشاء.';
    categoriesFolder.item.forEach((item) => {
        if (item.name === 'List Categories') {
            item.request.description = 'كل التصنيفات مع القسم المرتبط. يمكن التصفية بـ ?section={{sectionId}}';
            item.request.url.query = [
                {
                    key: 'section',
                    value: '{{sectionId}}',
                    disabled: true,
                    description: 'Filter categories by section id',
                },
            ];
        }
        if (item.name === 'Create Category (JSON + image URL)' && item.request.body) {
            item.request.body.raw = '{\n  "name": "Chalets",\n  "nameAr": "شاليهات",\n  "section": "{{sectionId}}",\n  "image": "https://example.com/category.jpg"\n}';
            item.request.description = 'section مطلوب: معرف القسم اللي التصنيف تابع له.';
        }
        if (item.name === 'Create Category (file)' && item.request.body?.formdata) {
            const hasSection = item.request.body.formdata.some((field) => field.key === 'section');
            if (!hasSection) {
                item.request.body.formdata.splice(1, 0, {
                    key: 'section',
                    value: '{{sectionId}}',
                    type: 'text',
                });
            }
        }
        if (item.name === 'Update Category' && item.request.body) {
            item.request.body.raw = '{\n  "name": "Villas",\n  "nameAr": "فيلات",\n  "section": "{{sectionId}}"\n}';
        }
    });
}

writeJson('Kuba_Admin.postman_collection.json', admin);

const owner = readJson('Kuba_Owner.postman_collection.json');
upsertVariable(owner, {
    key: 'sectionId',
    value: '',
    type: 'string',
});
const lookups = findFolder(owner, 'Lookups');
if (lookups) {
    lookups.item = lookups.item.filter((item) => item.name !== 'List Sections');
    lookups.item.unshift({
        name: 'List Sections',
        request: {
            method: 'GET',
            header: [],
            url: {
                raw: '{{baseUrl}}/admin/sections',
                host: ['{{baseUrl}}'],
                path: ['admin', 'sections'],
            },
            description: 'الأقسام الرئيسية مع تصنيفاتها. صاحب الإعلان يقرأها عشان يختار تصنيف تابع لقسم.',
        },
        event: [
            {
                listen: 'test',
                script: {
                    type: 'text/javascript',
                    exec: [
                        'const res = pm.response.json();',
                        'const list = res.data && res.data.sections;',
                        'const first = Array.isArray(list) ? list[0] : null;',
                        'if (first) {',
                        '  const id = first.id || first._id;',
                        '  if (id && !pm.collectionVariables.get("sectionId")) pm.collectionVariables.set("sectionId", String(id));',
                        '}',
                    ],
                },
            },
        ],
    });
    const ownerCategories = lookups.item.find((item) => item.name === 'List Categories');
    if (ownerCategories) {
        ownerCategories.request.description = 'التصنيفات مع القسم المرتبط. يمكن التصفية بـ section.';
        ownerCategories.request.url.query = [
            {
                key: 'section',
                value: '{{sectionId}}',
                disabled: true,
            },
        ];
    }
}
writeJson('Kuba_Owner.postman_collection.json', owner);

const register = readJson('Register_as_Owner.postman_collection.json');
const reference = findFolder(register, 'Reference (public)');
if (reference) {
    reference.item = reference.item.filter((item) => item.name !== 'Get Sections');
    reference.item.unshift({
        name: 'Get Sections',
        request: {
            method: 'GET',
            url: '{{baseUrl}}/sections',
            description: 'الأقسام الرئيسية مع التصنيفات التابعة لكل قسم.',
        },
    });
    const getCategories = reference.item.find((item) => item.name === 'Get Categories');
    if (getCategories) {
        getCategories.request.description = 'التصنيفات. كل تصنيف فيه القسم التابع له.';
    }
}
writeJson('Register_as_Owner.postman_collection.json', register);

console.log('Postman collections updated with sections.');
