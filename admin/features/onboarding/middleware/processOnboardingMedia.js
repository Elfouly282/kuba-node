const fs = require('fs');
const APIError = require('../../../utils/apiError');
const { compressOnboardingVideo } = require('../../../../src/utils/compressVideo');

const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
const VIDEO_MIME = /^video\//i;
const VIDEO_EXT = /\.(mp4|webm|mov|m4v)$/i;

const safeUnlink = (filePath) => {
    if (!filePath) return;
    try { fs.unlinkSync(filePath); } catch (_) { }
};

const isVideoFile = (file) => {
    if (!file) return false;
    return VIDEO_MIME.test(file.mimetype || '') || VIDEO_EXT.test(file.originalname || file.filename || '');
};

const collectFiles = (req) => ({
    imageFile: req.files?.image?.[0] || null,
    videoFile: req.files?.video?.[0] || null,
});

const cleanupFiles = (files) => {
    files.filter(Boolean).forEach((file) => safeUnlink(file.path));
};

const processOnboardingMedia = async (req, _res, next) => {
    const { imageFile, videoFile } = collectFiles(req);
    if (!imageFile && !videoFile) return next();

    const uploaded = [imageFile, videoFile];

    try {
        const imageFieldIsVideo = isVideoFile(imageFile);
        const resolvedVideo = videoFile || (imageFieldIsVideo ? imageFile : null);
        const resolvedImage = imageFieldIsVideo ? null : imageFile;

        if (resolvedImage && resolvedVideo) {
            cleanupFiles(uploaded);
            return next(new APIError('errors.onboardingMediaConflict', 400));
        }

        if (resolvedImage) {
            if (resolvedImage.size > MAX_IMAGE_SIZE) {
                cleanupFiles(uploaded);
                return next(new APIError('errors.fileTooLarge', 400));
            }

            req.onboardingMedia = {
                mediaType: 'image',
                image: `onboarding/${resolvedImage.filename}`,
                video: null,
            };
            return next();
        }

        const compressed = await compressOnboardingVideo(resolvedVideo.path);
        req.onboardingMedia = {
            mediaType: 'video',
            video: `onboarding/${compressed.videoFilename}`,
            image: compressed.posterFilename ? `onboarding/${compressed.posterFilename}` : null,
        };
        next();
    } catch (err) {
        cleanupFiles(uploaded);
        next(err instanceof APIError ? err : new APIError('errors.videoCompressFailed', 400));
    }
};

module.exports = { processOnboardingMedia, isVideoFile };
