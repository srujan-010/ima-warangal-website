const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'client', 'src');
const GOLD_HEX = /#F4B400/gi;
const GOLD_HEX_2 = /#ffcc00/gi;
const GOLD_HEX_3 = /#e0a500/gi;
const GOLD_HEX_4 = /#e6b800/gi;
const GOLD_HEX_5 = /#cca300/gi;

const NAVY_BLUE = '#0A1F5C';

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
    });
}

walkDir(srcDir, (filePath) => {
    if (filePath.endsWith('.css') || filePath.endsWith('.js') || filePath.endsWith('.jsx')) {
        let content = fs.readFileSync(filePath, 'utf8');
        let newContent = content
            .replace(GOLD_HEX, NAVY_BLUE)
            .replace(GOLD_HEX_2, NAVY_BLUE)
            .replace(GOLD_HEX_3, '#1a3b8c') // Lighter blue for hover
            .replace(GOLD_HEX_4, NAVY_BLUE)
            .replace(GOLD_HEX_5, '#1a3b8c');

        if (content !== newContent) {
            fs.writeFileSync(filePath, newContent, 'utf8');
            console.log(`Hex Updated: ${filePath}`);
        }
    }
});
