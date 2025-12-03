const fs = require('fs');
const path = require('path');

// CSS files in order
const cssFiles = [
    'variables.css',
    'base.css',
    'components.css',
    'animations.css'
];

// JS files in dependency order
const jsFiles = [
    // Core (state must come first)
    'state.js',
    'storage.js',
    'timer.js',

    // UI utilities (needed by modules)
    'audio.js',
    'notifications.js',

    // Modules (can depend on core and ui)
    'wellness.js',
    'hydration.js',
    'stretches.js',
    'breathing.js',
    'profiles.js',
    'settings.js',
    'data.js',

    // Events (depends on modules)
    'events.js',

    // Main (init, must be last)
    'main.js'
];

// Read and concatenate files
function readFiles(files) {
    return files.map(file => {
        const filePath = path.join(__dirname, file);
        try {
            const content = fs.readFileSync(filePath, 'utf8');
            return `/* === ${file} === */\n${content}`;
        } catch (e) {
            console.error(`Error reading ${file}:`, e.message);
            process.exit(1);
        }
    }).join('\n\n');
}

// Build
console.log('Building Wellness Loop...');

const css = readFiles(cssFiles);
const js = readFiles(jsFiles);
const template = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');

// Inject CSS and JS into template
const output = template
    .replace('/* CSS_PLACEHOLDER */', css)
    .replace('/* JS_PLACEHOLDER */', js);

// Write output directly to current directory
const outputPath = path.join(__dirname, 'wellness_loop_built.html');
fs.writeFileSync(outputPath, output);

console.log(`✓ Built: ${outputPath}`);
console.log(`  CSS: ${cssFiles.length} files`);
console.log(`  JS:  ${jsFiles.length} files`);
