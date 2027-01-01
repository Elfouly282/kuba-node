const assert = (ok, message) => {
    if (!ok) throw new Error(message);
};

const {
    kubaStatusFromBeds24,
    beds24StatusFromKuba,
    stayWindowFromBeds24,
    guestFromBeds24,
    extractBookingPayload,
    extractInventoryPayload,
    outboundBookingBody,
} = require('../src/features/beds24/bookingMap');
const { webhookAuthorized } = require('../src/features/beds24/webhookAuth');
const { mappingEligible } = require('../src/features/beds24/mappingService');

assert(kubaStatusFromBeds24('cancelled') === 'cancelled', 'cancel status');
assert(kubaStatusFromBeds24('confirmed') === 'confirmed', 'confirm status');
assert(kubaStatusFromBeds24('request') === 'pending', 'request status');
assert(beds24StatusFromKuba('cancelled') === 'cancelled', 'kuba cancel');
assert(beds24StatusFromKuba('pending') === 'confirmed', 'kuba pending maps to confirmed on channel');

const nested = extractBookingPayload({ booking: { id: 99, roomId: 1 } });
assert(nested.id === 99, 'nested webhook payload');

const window = stayWindowFromBeds24({ arrival: '2027-03-10', departure: '2027-03-13' });
assert(window.arrival === '2027-03-10', 'arrival');
assert(window.departure === '2027-03-13', 'departure');
assert(window.end > window.start, 'stay length');

const guest = guestFromBeds24({ firstName: 'Omar', lastName: 'Ali', email: 'a@b.com', numAdult: 2 });
assert(guest.fullName === 'Omar Ali' && guest.adults === 2, 'guest map');

const outbound = outboundBookingBody({
    booking: {
        startDate: new Date('2027-03-10T00:00:00+02:00'),
        endDate: new Date('2027-03-13T00:00:00+02:00'),
        totalPrice: 1200,
        status: 'pending',
        reference: 'AZR-111',
        guestDetails: guest,
    },
    mapping: { roomId: 555, propertyId: 44 },
    guest,
});
assert(outbound.roomId === 555 && outbound.allowWebhooks === false, 'outbound payload');
assert(outbound.arrival === '2027-03-10', 'outbound arrival');

const inventory = extractInventoryPayload({ roomId: '123', propId: '9', action: 'SYNC_ROOM' });
assert(inventory.roomId === 123 && inventory.propertyId === 9, 'inventory payload');

assert(webhookAuthorized({ headers: {} }, { webhookSecret: '' }) === true, 'open webhook in dev');
assert(webhookAuthorized({ headers: { 'x-beds24-secret': 's' } }, { webhookSecret: 's' }) === true, 'secret ok');
assert(webhookAuthorized({ headers: {} }, { webhookSecret: 's' }) === false, 'secret required');

assert(mappingEligible({ active: true, mode: 'test' }, { enabled: true, live: false }) === true, 'test mapping in staging');
assert(mappingEligible({ active: true, mode: 'live' }, { enabled: true, live: false }) === false, 'live mapping blocked');
assert(mappingEligible({ active: true, mode: 'live' }, { enabled: true, live: true }) === true, 'live mapping allowed');
assert(mappingEligible({ active: false, mode: 'test' }, { enabled: true, live: false }) === false, 'inactive mapping');

console.log('beds24 mapping tests passed');
