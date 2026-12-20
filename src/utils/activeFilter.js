const isAdminApiRequest = (req) => {
    const haystack = `${req.baseUrl || ''} ${req.originalUrl || ''}`;
    return haystack.includes('/api/v1/admin') || haystack.includes('/admin/');
};

const readActiveQuery = (req) => {
    const value = req.query?.active;
    if (value === undefined || value === null || value === '') return undefined;
    if (value === true || value === 'true' || value === '1' || value === 1) return true;
    if (value === false || value === 'false' || value === '0' || value === 0) return false;
    return undefined;
};

const shouldHideInactive = (req) => !isAdminApiRequest(req);

const activeListClause = (req) => {
    const requested = readActiveQuery(req);
    if (!isAdminApiRequest(req)) {
        return { active: { $ne: false } };
    }
    if (requested === true) return { active: { $ne: false } };
    if (requested === false) return { active: false };
    return null;
};

const applyActiveListFilter = (filter, req) => {
    const clause = activeListClause(req);
    if (!clause || !filter) return filter;
    if (Array.isArray(filter.$and)) {
        filter.$and.push(clause);
        return filter;
    }
    Object.assign(filter, clause);
    return filter;
};

const isInactiveDoc = (doc) => Boolean(doc) && doc.active === false;

const parseActiveBody = (value, defaultValue = true) => {
    if (value === undefined || value === null || value === '') return defaultValue;
    return value === true || value === 'true' || value === 1 || value === '1';
};

module.exports = {
    isAdminApiRequest,
    readActiveQuery,
    shouldHideInactive,
    activeListClause,
    applyActiveListFilter,
    isInactiveDoc,
    parseActiveBody,
};
