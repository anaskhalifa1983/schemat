#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Simple minification functions
function minifyCSS(css) {
    return css
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
        .replace(/\s+/g, ' ') // Collapse whitespace
        .replace(/\s*([{}:;,])\s*/g, '$1') // Remove spaces around brackets, colons, semicolons, commas
        .replace(/;\}/g, '}') // Remove trailing semicolons
        .trim();
}

function minifyJS(js) {
    return js
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove block comments
        .replace(/\/\/.*$/gm, '') // Remove line comments
        .replace(/\s+/g, ' ') // Collapse whitespace
        .replace(/\s*([{}:;,])\s*/g, '$1') // Remove spaces around brackets, colons, semicolons, commas
        .replace(/;\}/g, '}') // Remove trailing semicolons
        .trim();
}

function minifyHTML(html) {
    return html
        .replace(/<!--[\s\S]*?-->/g, '') // Remove HTML comments
        .replace(/\s+/g, ' ') // Collapse whitespace
        .replace(/>\s+</g, '><') // Remove spaces between tags
        .trim();
}

// Build process
async function build() {
    console.log('🚀 Starting build process...');
    
    // Create dist directory
    const distDir = path.join(__dirname, 'dist');
    if (!fs.existsSync(distDir)) {
        fs.mkdirSync(distDir);
    }
    
    try {
        // Read source files
        const html = fs.readFileSync('index.html', 'utf8');
        const css = fs.readFileSync('styles.css', 'utf8');
        const js = fs.readFileSync('app.js', 'utf8');
        const sw = fs.readFileSync('sw.js', 'utf8');
        const manifest = fs.readFileSync('manifest.json', 'utf8');
        
        // Minify files
        console.log('📝 Minifying files...');
        const minifiedHTML = minifyHTML(html);
        const minifiedCSS = minifyCSS(css);
        const minifiedJS = minifyJS(js);
        const minifiedSW = minifyJS(sw);
        
        // Write minified files
        fs.writeFileSync(path.join(distDir, 'index.html'), minifiedHTML);
        fs.writeFileSync(path.join(distDir, 'styles.css'), minifiedCSS);
        fs.writeFileSync(path.join(distDir, 'app.js'), minifiedJS);
        fs.writeFileSync(path.join(distDir, 'sw.js'), minifiedSW);
        fs.writeFileSync(path.join(distDir, 'manifest.json'), manifest);
        
        // Calculate file sizes
        const originalSizes = {
            html: Buffer.byteLength(html, 'utf8'),
            css: Buffer.byteLength(css, 'utf8'),
            js: Buffer.byteLength(js, 'utf8'),
            sw: Buffer.byteLength(sw, 'utf8')
        };
        
        const minifiedSizes = {
            html: Buffer.byteLength(minifiedHTML, 'utf8'),
            css: Buffer.byteLength(minifiedCSS, 'utf8'),
            js: Buffer.byteLength(minifiedJS, 'utf8'),
            sw: Buffer.byteLength(minifiedSW, 'utf8')
        };
        
        // Calculate savings
        const savings = {
            html: ((originalSizes.html - minifiedSizes.html) / originalSizes.html * 100).toFixed(1),
            css: ((originalSizes.css - minifiedSizes.css) / originalSizes.css * 100).toFixed(1),
            js: ((originalSizes.js - minifiedSizes.js) / originalSizes.js * 100).toFixed(1),
            sw: ((originalSizes.sw - minifiedSizes.sw) / originalSizes.sw * 100).toFixed(1)
        };
        
        console.log('\n📊 Build Results:');
        console.log('┌─────────┬────────────┬────────────┬──────────┐');
        console.log('│ File    │ Original   │ Minified   │ Savings  │');
        console.log('├─────────┼────────────┼────────────┼──────────┤');
        console.log(`│ HTML    │ ${(originalSizes.html/1024).toFixed(1)}KB     │ ${(minifiedSizes.html/1024).toFixed(1)}KB     │ ${savings.html}%    │`);
        console.log(`│ CSS     │ ${(originalSizes.css/1024).toFixed(1)}KB     │ ${(minifiedSizes.css/1024).toFixed(1)}KB     │ ${savings.css}%    │`);
        console.log(`│ JS      │ ${(originalSizes.js/1024).toFixed(1)}KB     │ ${(minifiedSizes.js/1024).toFixed(1)}KB     │ ${savings.js}%    │`);
        console.log(`│ SW      │ ${(originalSizes.sw/1024).toFixed(1)}KB     │ ${(minifiedSizes.sw/1024).toFixed(1)}KB     │ ${savings.sw}%    │`);
        console.log('└─────────┴────────────┴────────────┴──────────┘');
        
        const totalOriginal = Object.values(originalSizes).reduce((a, b) => a + b, 0);
        const totalMinified = Object.values(minifiedSizes).reduce((a, b) => a + b, 0);
        const totalSavings = ((totalOriginal - totalMinified) / totalOriginal * 100).toFixed(1);
        
        console.log(`\n💾 Total: ${(totalOriginal/1024).toFixed(1)}KB → ${(totalMinified/1024).toFixed(1)}KB (${totalSavings}% smaller)`);
        console.log('✅ Build completed successfully!');
        
    } catch (error) {
        console.error('❌ Build failed:', error.message);
        process.exit(1);
    }
}

// Run build if called directly
if (require.main === module) {
    build();
}

module.exports = { build, minifyCSS, minifyJS, minifyHTML };