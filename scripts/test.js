#!/usr/bin/env node

/**
 * Simple test to verify the package works correctly
 */

const data = require('../src/index');

let passed = 0;
let failed = 0;

function assert(condition, msg) {
    if (condition) {
        console.log(`  ✅ ${msg}`);
        passed++;
    } else {
        console.error(`  ❌ ${msg}`);
        failed++;
    }
}

console.log('🧪 Running tests...\n');

// Test data access
console.log('📦 Data Access:');
assert(data.adNetworks !== undefined, 'adNetworks is accessible');
assert(data.contentCreators !== undefined, 'contentCreators is accessible');
assert(data.developers !== undefined, 'developers is accessible');
assert(data.freelancers !== undefined, 'freelancers is accessible');
assert(data.influencers !== undefined, 'influencers is accessible');
assert(data.podcasts !== undefined, 'podcasts is accessible');
assert(data.publishers !== undefined, 'publishers is accessible');
assert(data.advertisers !== undefined, 'advertisers is accessible');

// Test getter functions
console.log('\n📥 Getter Functions:');
assert(typeof data.getAdNetworks === 'function', 'getAdNetworks() exists');
assert(typeof data.getContentCreators === 'function', 'getContentCreators() exists');
assert(typeof data.getAll === 'function', 'getAll() exists');

const all = data.getAll();
assert(Object.keys(all).length === 8, 'getAll() returns 8 datasets');

// Test search
console.log('\n🔍 Search:');
const results = data.search('Google');
assert(results.length > 0, `search("Google") returns ${results.length} results`);
assert(results[0].name.includes('Google'), `First result contains "Google": ${results[0].name}`);

const emptyResults = data.search('xyznonexistent123');
assert(emptyResults.length === 0, 'search("xyznonexistent123") returns 0 results');

// Test stats
console.log('\n📊 Stats:');
const stats = data.getStats();
assert(stats.adNetworks !== undefined, 'Stats includes adNetworks');
assert(stats.contentCreators !== undefined, 'Stats includes contentCreators');

// Test data structure
console.log('\n🏗️ Data Structure:');
assert(data.adNetworks.detailed && data.adNetworks.detailed.length > 0, 'Ad networks has detailed data');
assert(data.contentCreators.categories && data.contentCreators.categories.length > 0, 'Content creators has categories');
assert(data.developers.categories && data.developers.categories.length > 0, 'Developers has categories');

// Summary
console.log(`\n${'─'.repeat(40)}`);
console.log(`Results: ${passed} passed, ${failed} failed`);

if (failed > 0) {
    process.exit(1);
} else {
    console.log('✅ All tests passed!\n');
}
