const presentOnboardingScreen = (doc) => {
    if (!doc) return doc;
    const plain = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
    const video = plain.video || null;
    plain.video = video;
    plain.mediaType = video ? 'video' : 'image';
    return plain;
};

const presentOnboardingScreens = (docs) => (docs || []).map(presentOnboardingScreen);

module.exports = { presentOnboardingScreen, presentOnboardingScreens };
