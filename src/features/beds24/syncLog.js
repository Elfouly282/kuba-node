const Beds24SyncLog = require('./models/beds24SyncLogModel');

const writeLog = async (entry) => {
    try {
        return await Beds24SyncLog.create(entry);
    } catch (error) {
        console.error('Beds24 sync log failed:', error.message);
        return null;
    }
};

const listLogs = (limit = 50) => Beds24SyncLog.find({})
    .sort({ createdAt: -1 })
    .limit(Math.min(Number(limit) || 50, 200));

module.exports = {
    writeLog,
    listLogs,
};
