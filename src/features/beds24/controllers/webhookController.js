const { webhookAuthorized } = require('../webhookAuth');
const { ingestBooking } = require('../bookingSync');
const { ingestInventory } = require('../inventorySync');
const { SuccessResponse, FailResponse } = require('../../../utils/apiResponse');

exports.bookingWebhook = async (req, res) => {
    if (!webhookAuthorized(req)) {
        return FailResponse.send(res, 401, { message: 'Invalid webhook secret' });
    }
    const result = await ingestBooking(req.body || {});
    return SuccessResponse.ok(res, { data: { result } });
};

exports.inventoryWebhook = async (req, res) => {
    if (!webhookAuthorized(req)) {
        return FailResponse.send(res, 401, { message: 'Invalid webhook secret' });
    }
    const result = await ingestInventory(req.body || {});
    return SuccessResponse.ok(res, { data: { result } });
};
