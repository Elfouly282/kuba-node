const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const ffmpegPath = require('ffmpeg-static');

const COMPRESS_TIMEOUT_MS = 3 * 60 * 1000;

const runFfmpeg = (args, timeoutMs = COMPRESS_TIMEOUT_MS) =>
    new Promise((resolve, reject) => {
        if (!ffmpegPath) {
            reject(new Error('ffmpeg binary is not available'));
            return;
        }

        const child = spawn(ffmpegPath, args, { windowsHide: true });
        let stderr = '';

        const timer = setTimeout(() => {
            child.kill('SIGKILL');
            reject(new Error('ffmpeg timed out'));
        }, timeoutMs);

        child.stderr.on('data', (chunk) => {
            stderr += chunk.toString();
            if (stderr.length > 20000) stderr = stderr.slice(-20000);
        });

        child.on('error', (err) => {
            clearTimeout(timer);
            reject(err);
        });

        child.on('close', (code) => {
            clearTimeout(timer);
            if (code === 0) resolve(stderr);
            else reject(new Error(stderr.trim() || `ffmpeg exited with code ${code}`));
        });
    });

const safeUnlink = (filePath) => {
    if (!filePath) return;
    try { fs.unlinkSync(filePath); } catch (_) { }
};

const compressOnboardingVideo = async (inputPath) => {
    const dir = path.dirname(inputPath);
    const base = path.parse(inputPath).name;
    const outputPath = path.join(dir, `${base}-compressed.mp4`);
    const posterPath = path.join(dir, `${base}-poster.jpg`);

    try {
        await runFfmpeg([
            '-y',
            '-i', inputPath,
            '-map', '0:v:0',
            '-map', '0:a?',
            '-vf', "scale='min(1280,iw)':-2",
            '-c:v', 'libx264',
            '-preset', 'veryfast',
            '-crf', '28',
            '-profile:v', 'main',
            '-level', '4.0',
            '-pix_fmt', 'yuv420p',
            '-c:a', 'aac',
            '-b:a', '96k',
            '-ac', '2',
            '-movflags', '+faststart',
            '-max_muxing_queue_size', '1024',
            outputPath,
        ]);

        if (!fs.existsSync(outputPath) || fs.statSync(outputPath).size === 0) {
            throw new Error('compressed video was not created');
        }

        try {
            await runFfmpeg([
                '-y',
                '-ss', '0.4',
                '-i', outputPath,
                '-frames:v', '1',
                '-q:v', '4',
                posterPath,
            ], 30000);
        } catch (_) {
            safeUnlink(posterPath);
        }

        safeUnlink(inputPath);

        return {
            videoPath: outputPath,
            videoFilename: path.basename(outputPath),
            posterPath: fs.existsSync(posterPath) ? posterPath : null,
            posterFilename: fs.existsSync(posterPath) ? path.basename(posterPath) : null,
        };
    } catch (err) {
        safeUnlink(outputPath);
        safeUnlink(posterPath);
        throw err;
    }
};

module.exports = { compressOnboardingVideo, runFfmpeg };
