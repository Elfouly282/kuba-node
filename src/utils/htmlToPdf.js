const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');

const CANDIDATES = [
    process.env.CHROME_PATH,
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
];

const findBrowser = () => CANDIDATES.find((candidate) => candidate && fs.existsSync(candidate));

const htmlToPdf = (html) => new Promise((resolve, reject) => {
    const browser = findBrowser();
    if (!browser) {
        reject(new Error('Chrome or Edge is required to build the invoice PDF'));
        return;
    }

    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'kuba-invoice-'));
    const htmlPath = path.join(dir, 'invoice.html');
    const pdfPath = path.join(dir, 'invoice.pdf');
    fs.writeFileSync(htmlPath, html, 'utf8');
    const fileUrl = `file:///${htmlPath.replace(/\\/g, '/')}`;

    execFile(browser, [
        '--headless=new',
        '--disable-gpu',
        '--no-sandbox',
        '--no-pdf-header-footer',
        `--print-to-pdf=${pdfPath}`,
        fileUrl,
    ], { timeout: 30000 }, (error) => {
        try {
            if (error) {
                reject(error);
                return;
            }
            resolve(fs.readFileSync(pdfPath));
        } catch (readError) {
            reject(readError);
        } finally {
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });
});

module.exports = { htmlToPdf, findBrowser };
