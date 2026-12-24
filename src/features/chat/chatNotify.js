const User = require('../auth/models/userModel');

const notifyUser = async (userId, { title, body, data }) => {
    try {
        const user = await User.findById(userId).select('+fcmTokens');
        const tokens = (user?.fcmTokens || []).filter(Boolean);
        if (!tokens.length) return;

        const messaging = require('../../../admin/config/firebase').messaging();
        await messaging.sendEachForMulticast({
            tokens,
            notification: { title, body },
            data: Object.fromEntries(
                Object.entries(data || {}).map(([key, value]) => [key, String(value ?? '')])
            ),
        });
    } catch (err) {
        console.error('CHAT NOTIFY ERROR:', err.message);
    }
};

module.exports = { notifyUser };
