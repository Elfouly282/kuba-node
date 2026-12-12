const firstQueryId = (...values) => {
    for (const value of values) {
        const raw = Array.isArray(value) ? value[0] : value;
        if (raw === undefined || raw === null) continue;
        const text = String(raw).trim();
        if (text) return text;
    }
    return '';
};

module.exports = { firstQueryId };
