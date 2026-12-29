const firebase = require('../../../admin/config/firebase');

const firebaseUidFor = (user) => user.firebaseUid || String(user._id);

const issueFirebaseToken = async (user) => {
    if (!user?._id) return null;
    const uid = firebaseUidFor(user);
    const claims = {
        mongoId: String(user._id),
        role: user.role || 'user',
    };
    try {
        await firebase.auth().setCustomUserClaims(uid, claims);
    } catch (err) {
        if (err.code === 'auth/user-not-found') {
            await firebase.auth().createUser({ uid });
            await firebase.auth().setCustomUserClaims(uid, claims);
        } else {
            console.error('CHAT FIREBASE CLAIMS:', err.message);
        }
    }
    if (!user.firebaseUid) {
        user.firebaseUid = uid;
        await user.save({ validateBeforeSave: false }).catch(() => {});
    }
    return firebase.auth().createCustomToken(uid, claims);
};

module.exports = { issueFirebaseToken };
