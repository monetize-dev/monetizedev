#!/usr/bin/env node

/**
 * Build script for monetizedev
 * Copies source files to dist/ for npm publishing
 */

const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..', 'src');
const distDir = path.join(__dirname, '..', 'dist');
const typesDir = path.join(__dirname, '..', 'types');

// Clean dist
if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true });
}
fs.mkdirSync(distDir, { recursive: true });

// Copy main entry files
fs.copyFileSync(
    path.join(srcDir, 'index.js'),
    path.join(distDir, 'index.js')
);

fs.copyFileSync(
    path.join(srcDir, 'index.mjs'),
    path.join(distDir, 'index.mjs')
);

// Copy types
fs.copyFileSync(
    path.join(typesDir, 'index.d.ts'),
    path.join(distDir, 'index.d.ts')
);

// Copy data directory
const dataDir = path.join(srcDir, 'data');
const distDataDir = path.join(distDir, 'data');
fs.mkdirSync(distDataDir, { recursive: true });

const dataFiles = fs.readdirSync(dataDir);
dataFiles.forEach(file => {
    fs.copyFileSync(
        path.join(dataDir, file),
        path.join(distDataDir, file)
    );
});

// Create individual entry points for subpath exports
const datasets = [
    'ad-networks',
    'content-creators',
    'developers',
    'freelancers',
    'influencers',
    'podcasts',
    'publishers',
    'advertisers',
];

// Create platform subdir
const platformsDir = path.join(distDir, 'platforms');
fs.mkdirSync(platformsDir, { recursive: true });

datasets.forEach(name => {
    const isAdNetwork = name === 'ad-networks';
    const targetDir = isAdNetwork ? distDir : platformsDir;
    const dataPath = `./data/${name}.json`;
    const relDataPath = isAdNetwork ? dataPath : `../data/${name}.json`;

    // CJS
    fs.writeFileSync(
        path.join(targetDir, `${name}.js`),
        `module.exports = require('${relDataPath}');\n`
    );

    // ESM
    fs.writeFileSync(
        path.join(targetDir, `${name}.mjs`),
        `import { createRequire } from 'module';\nconst require = createRequire(import.meta.url);\nexport default require('${relDataPath}');\n`
    );

    // Types
    fs.writeFileSync(
        path.join(targetDir, `${name}.d.ts`),
        `import { ${isAdNetwork ? 'AdNetworkData' : 'PlatformData'} } from '${isAdNetwork ? './index' : '../index'}';\ndeclare const data: ${isAdNetwork ? 'AdNetworkData' : 'PlatformData'};\nexport default data;\n`
    );
});

console.log('✅ Build complete! Files in dist/:');
const listFiles = (dir, prefix = '') => {
    fs.readdirSync(dir).forEach(f => {
        const fp = path.join(dir, f);
        if (fs.statSync(fp).isDirectory()) {
            listFiles(fp, prefix + f + '/');
        } else {
            console.log(`   ${prefix}${f}`);
        }
    });
};
listFiles(distDir);
