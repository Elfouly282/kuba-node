const dns = require('dns');
try { dns.setServers(['8.8.8.8', '8.8.4.4', '1.1.1.1']); } catch (_) {}
require('dotenv').config();
const mongoose = require('mongoose');
const { generateToken } = require('../src/utils/generateToken');
const User = require('../src/features/auth/models/userModel');
const fs = require('fs');

(async () => {
    await mongoose.connect(process.env.DB_URI);
    const user = await User.findById('6ad0878b8ad74ecb96394759');
    const token = generateToken({ id: user._id, role: user.role });
    fs.writeFileSync(
        'C:/Users/abdel/AppData/Local/Temp/kuba-owner-session.json',
        JSON.stringify({
            token,
            user: { id: String(user._id), _id: String(user._id), name: user.name, email: user.email, role: user.role },
        })
    );
    console.log('SESSION_WRITTEN');
    await mongoose.disconnect();
})().catch((e) => {
    console.error(e);
    process.exit(1);
});
