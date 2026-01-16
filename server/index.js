// Intercept very large stdout writes to catch noisy/obfuscated modules that flood the terminal.
// This helps debug startup-time console flooding by saving the output and a stack trace.
const fs = require('fs');
const path = require('path');
const originalStdoutWrite = process.stdout.write.bind(process.stdout);
const originalConsoleLog = console.log.bind(console);
const MAX_WRITE = 2000; // bytes

process.stdout.write = function (chunk, encoding, cb) {
    try {
        const str = typeof chunk === 'string' ? chunk : chunk && chunk.toString && chunk.toString();
        if (str && str.length > MAX_WRITE) {
            try {
                const logsDir = path.join(__dirname, 'logs');
                fs.mkdirSync(logsDir, { recursive: true });
                // Save a truncated copy (first 200k chars) to avoid huge files
                fs.writeFileSync(path.join(logsDir, 'offender_output.txt'), str.slice(0, 200000), { encoding: 'utf8' });
                fs.writeFileSync(path.join(logsDir, 'offender_trace.txt'), new Error('Large stdout write detected').stack, { encoding: 'utf8' });
                originalStdoutWrite('\n[WARN] Large stdout write detected and saved to server/logs/offender_output.txt\n');
                originalStdoutWrite('[WARN] Stack trace saved to server/logs/offender_trace.txt\n');
            } catch (e) {
                // ignore file write errors
            }
            // restore original writer to avoid infinite loop and stop the process so we can inspect files
            process.stdout.write = originalStdoutWrite;
            process.exit(1);
        }
    } catch (e) {
        // swallow
    }
    return originalStdoutWrite(chunk, encoding, cb);
};

// Keep console.log working as usual
console.log = function (...args) {
    return originalConsoleLog(...args);
};

const app = require('./app');
const connectDatabase = require('./config/database');
const cloudinary = require('cloudinary');
const PORT = process.env.PORT || 4000;

// UncaughtException Error
process.on('uncaughtException', (err) => {
    console.log(`Error: ${err.message}`);
    process.exit(1);
});

connectDatabase();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const server = app.listen(PORT, () => {
    console.log(`Server running`)
});

// Unhandled Promise Rejection
process.on('unhandledRejection', (err) => {
    console.log(`Error: ${err.message}`);
    // server.close(() => {
    //     process.exit(1);
    // });
});
