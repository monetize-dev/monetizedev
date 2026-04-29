#!/usr/bin/env node

/**
 * Validates all JSON data files for correct structure
 */

const fs = require('fs');
const path = require('path');

const dataDir = path.join(__dirname, '..', 'src', 'data');
let errors = 0;
let totalPlatforms = 0;

console.log('🔍 Validating monetizedev...\n');

const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.json') && f !== 'index.json');

files.forEach(file => {
    const filePath = path.join(dataDir, file);
    try {
        const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        const categories = data.categories || data.detailed || [];
        let count = 0;

        if (Array.isArray(categories)) {
            categories.forEach(cat => {
                const items = cat.platforms || cat.networks || [];
                count += items.length;

                items.forEach(item => {
                    if (!item.name) {
                        console.error(`  ❌ Missing name in ${file} > ${cat.name}`);
                        errors++;
                    }
                    if (!item.domain && !item.bestOf) {
                        console.error(`  ❌ Missing domain/bestOf in ${file} > ${item.name}`);
                        errors++;
                    }
                });
            });
        }

        totalPlatforms += count;
        console.log(`  ✅ ${file} — ${count} platforms in ${categories.length} categories`);
    } catch (e) {
        console.error(`  ❌ ${file} — Invalid JSON: ${e.message}`);
        errors++;
    }
});

console.log(`\n📊 Total: ${totalPlatforms} platforms across ${files.length} datasets`);

if (errors > 0) {
    console.error(`\n❌ ${errors} error(s) found!`);
    process.exit(1);
} else {
    console.log('\n✅ All validations passed!');
}
