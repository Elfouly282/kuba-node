const BlockedPeriod = require('../bookings/models/blockedPeriodModel');
const { parseBlock } = require('../bookings/blockedPeriods');
const { cairoDay, addDays } = require('../bookings/cairoTime');
const { beds24Config, isConfigured } = require('./config');
const { canCallLive, postCalendar, getCalendar } = require('./beds24Client');
const { writeLog } = require('./syncLog');
const { mappingEligible, findMappingForListing, findMappingByRoomId } = require('./mappingService');
const { extractInventoryPayload } = require('./bookingMap');

const NOTE = 'beds24-inventory';

const pushBlackout = async ({ advertisementId, roomId, start, end, closed }) => {
    const config = beds24Config();
    const mapping = await findMappingForListing(advertisementId, roomId || null);
    if (!mappingEligible(mapping, config) || mapping.syncInventory === false) {
        return { skipped: 'unmapped' };
    }

    const from = cairoDay(start);
    const to = cairoDay(end);
    const lastNight = to > from ? addDays(to, -1) : from;
    const calendar = [{
        from,
        to: lastNight,
        override: closed ? 'blackout' : 'none',
        numAvail: closed ? 0 : 1,
    }];
    const payload = [{ roomId: mapping.roomId, calendar }];
    const dryRun = !(await canCallLive(config));

    await writeLog({
        direction: 'outbound',
        kind: 'inventory',
        mapping: mapping._id,
        roomId: mapping.roomId,
        dryRun,
        success: true,
        message: dryRun
            ? (isConfigured(config) ? 'Dry run inventory write' : 'Dry run: credentials missing')
            : 'Inventory written to Beds24',
        request: payload,
        response: dryRun ? undefined : await postCalendar(payload),
    });
    mapping.lastSyncedAt = new Date();
    await mapping.save();
    return { dryRun, payload };
};

const afterBlockChanged = (block, closed) => {
    if (!block) return;
    Promise.resolve(pushBlackout({
        advertisementId: block.advertisement,
        roomId: block.room,
        start: block.startsAt,
        end: block.endsAt,
        closed,
    })).catch((error) => console.error('Beds24 inventory sync failed:', error.message || error));
};

const ingestInventory = async (body) => {
    const config = beds24Config();
    const payload = extractInventoryPayload(body);
    const mapping = payload.roomId ? await findMappingByRoomId(payload.roomId) : null;
    if (!mappingEligible(mapping, config) || mapping.syncInventory === false) {
        await writeLog({
            direction: 'inbound',
            kind: 'inventory',
            roomId: payload.roomId || null,
            success: false,
            message: 'No active mapping for this inventory webhook',
            request: payload,
        });
        return { skipped: 'unmapped' };
    }

    if (!(await canCallLive(config))) {
        await writeLog({
            direction: 'inbound',
            kind: 'inventory',
            mapping: mapping._id,
            roomId: payload.roomId,
            dryRun: true,
            success: true,
            message: 'Inventory webhook received; calendar pull waits for credentials',
            request: payload,
        });
        return { dryRun: true };
    }

    const startDate = cairoDay(new Date());
    const endDate = addDays(startDate, 180);
    const calendar = await getCalendar({ roomId: mapping.roomId, startDate, endDate });
    const days = calendar?.data?.[0]?.calendar || [];
    const closedDays = days.filter((day) => day.override === 'blackout' || Number(day.numAvail) === 0);

    await BlockedPeriod.deleteMany({
        advertisement: mapping.advertisement,
        room: mapping.room || null,
        note: NOTE,
    });

    for (const day of closedDays) {
        const date = day.from || day.date;
        if (!date) continue;
        const parsed = parseBlock({ kind: 'days', startDay: date, endDay: date, note: NOTE });
        await BlockedPeriod.create({
            advertisement: mapping.advertisement,
            room: mapping.room || null,
            ...parsed,
        });
    }

    mapping.lastSyncedAt = new Date();
    await mapping.save();
    await writeLog({
        direction: 'inbound',
        kind: 'inventory',
        mapping: mapping._id,
        roomId: payload.roomId,
        success: true,
        message: `Applied ${closedDays.length} closed days from Beds24`,
        request: payload,
        response: { closedDays: closedDays.length },
    });
    return { applied: closedDays.length };
};

module.exports = {
    pushBlackout,
    afterBlockChanged,
    ingestInventory,
};
