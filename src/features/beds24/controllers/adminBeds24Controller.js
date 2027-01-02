const { SuccessResponse } = require('../../../utils/apiResponse');
const { beds24Config, isConfigured } = require('../config');
const { canCallLive, exchangeInviteCode, getProperties } = require('../beds24Client');
const { hasStoredRefreshToken } = require('../credentialStore');
const { writeLog, listLogs } = require('../syncLog');
const {
    presentMapping,
    listMappings,
    upsertMapping,
    getMapping,
    removeMapping,
} = require('../mappingService');

exports.status = async (_req, res) => {
    const config = beds24Config();
    const stored = await hasStoredRefreshToken();
    SuccessResponse.ok(res, {
        data: {
            enabled: config.enabled,
            live: config.live,
            configured: isConfigured(config) || stored,
            canCallLive: await canCallLive(config),
            baseUrl: config.baseUrl,
            hasRefreshToken: Boolean(config.refreshToken) || stored,
            hasInviteCode: Boolean(config.inviteCode),
            hasWebhookSecret: Boolean(config.webhookSecret),
            webhookPaths: {
                booking: '/api/v1/webhooks/beds24/booking',
                inventory: '/api/v1/webhooks/beds24/inventory',
            },
        },
    });
};

exports.setup = async (req, res) => {
    const code = String(req.body?.inviteCode || beds24Config().inviteCode || '').trim();
    const data = await exchangeInviteCode(code);
    await writeLog({
        direction: 'outbound',
        kind: 'auth',
        success: true,
        message: 'Exchanged invite code for refresh token. Store BEDS24_REFRESH_TOKEN in env.',
        response: { expiresIn: data.expiresIn, hasRefreshToken: Boolean(data.refreshToken) },
    });
    SuccessResponse.ok(res, {
        message: 'Refresh token stored on the backend.',
        data: {
            expiresIn: data.expiresIn,
            stored: Boolean(data.refreshToken),
            tokenPreview: data.token ? `${String(data.token).slice(0, 8)}…` : '',
        },
    });
};

exports.properties = async (_req, res) => {
    const config = beds24Config();
    if (!(await canCallLive(config))) {
        return SuccessResponse.ok(res, {
            data: { properties: [], dryRun: true, configured: isConfigured(config) },
        });
    }
    const payload = await getProperties();
    await writeLog({
        direction: 'inbound',
        kind: 'properties',
        success: true,
        message: 'Fetched Beds24 properties',
        response: { count: Array.isArray(payload.data) ? payload.data.length : 0 },
    });
    SuccessResponse.ok(res, { data: { properties: payload.data || payload } });
};

exports.list = async (_req, res) => {
    const mappings = await listMappings();
    SuccessResponse.ok(res, {
        results: mappings.length,
        data: { mappings: mappings.map(presentMapping) },
    });
};

exports.create = async (req, res) => {
    const mapping = await upsertMapping(req.body || {});
    SuccessResponse.created(res, {
        message: req.t('messages.beds24MappingSaved'),
        data: { mapping: presentMapping(mapping) },
    });
};

exports.update = async (req, res) => {
    const current = await getMapping(req.params.id);
    const mapping = await upsertMapping({
        advertisement: req.body.advertisement || current.advertisement,
        room: req.body.room === undefined ? current.room : req.body.room,
        propertyId: req.body.propertyId ?? current.propertyId,
        roomId: req.body.roomId ?? current.roomId,
        unitCode: req.body.unitCode ?? current.unitCode,
        mode: req.body.mode ?? current.mode,
        syncBookings: req.body.syncBookings ?? current.syncBookings,
        syncInventory: req.body.syncInventory ?? current.syncInventory,
        active: req.body.active ?? current.active,
        notes: req.body.notes ?? current.notes,
    });
    SuccessResponse.ok(res, {
        message: req.t('messages.beds24MappingSaved'),
        data: { mapping: presentMapping(mapping) },
    });
};

exports.remove = async (req, res) => {
    await removeMapping(req.params.id);
    SuccessResponse.ok(res, { message: req.t('messages.beds24MappingDeleted') });
};

exports.logs = async (req, res) => {
    const logs = await listLogs(req.query.limit);
    SuccessResponse.ok(res, {
        results: logs.length,
        data: { logs },
    });
};
