/**
 * monetizedev
 * Comprehensive database of 500+ ad networks, monetization platforms, and digital creator tools.
 * 
 * @see https://monetizedev.com
 * @license MIT
 */

const adNetworks = require('./data/ad-networks.json');
const contentCreators = require('./data/content-creators.json');
const developers = require('./data/developers.json');
const freelancers = require('./data/freelancers.json');
const influencers = require('./data/influencers.json');
const podcasts = require('./data/podcasts.json');
const publishers = require('./data/publishers.json');
const advertisers = require('./data/advertisers.json');

/**
 * Get all ad networks data
 * @returns {Object} Ad networks directory and detailed info
 */
function getAdNetworks() {
    return adNetworks;
}

/**
 * Get all content creator platforms
 * @returns {Object} Content creator platforms by social media category
 */
function getContentCreators() {
    return contentCreators;
}

/**
 * Get all developer monetization platforms
 * @returns {Object} Developer platforms by category (app, game, web, plugin, etc.)
 */
function getDevelopers() {
    return developers;
}

/**
 * Get all freelancer platforms
 * @returns {Object} Freelance platforms by skill category
 */
function getFreelancers() {
    return freelancers;
}

/**
 * Get all influencer platforms and tools
 * @returns {Object} Influencer tools including brand partnerships, analytics, and media kits
 */
function getInfluencers() {
    return influencers;
}

/**
 * Get all podcast platforms
 * @returns {Object} Podcast hosting, monetization, distribution, and production tools
 */
function getPodcasts() {
    return podcasts;
}

/**
 * Get all publisher monetization platforms
 * @returns {Object} Ad networks and tools for website publishers
 */
function getPublishers() {
    return publishers;
}

/**
 * Get all advertiser platforms
 * @returns {Object} Advertising platforms by campaign type
 */
function getAdvertisers() {
    return advertisers;
}

/**
 * Get all data combined
 * @returns {Object} All datasets combined
 */
function getAll() {
    return {
        adNetworks,
        contentCreators,
        developers,
        freelancers,
        influencers,
        podcasts,
        publishers,
        advertisers,
    };
}

/**
 * Search across all platforms by name
 * @param {string} query - Search query
 * @returns {Array} Matching platforms from all datasets
 */
function search(query) {
    const q = query.toLowerCase();
    const results = [];

    const searchInCategories = (data, source) => {
        const categories = data.categories || [];
        categories.forEach(cat => {
            const platforms = cat.platforms || cat.networks || [];
            platforms.forEach(platform => {
                if (platform.name && platform.name.toLowerCase().includes(q)) {
                    results.push({
                        ...platform,
                        category: cat.name,
                        source,
                    });
                }
            });
        });
    };

    // Search ad networks detailed
    if (adNetworks.detailed) {
        searchInCategories({ categories: adNetworks.detailed }, 'ad-networks');
    }

    searchInCategories(contentCreators, 'content-creators');
    searchInCategories(developers, 'developers');
    searchInCategories(freelancers, 'freelancers');
    searchInCategories(influencers, 'influencers');
    searchInCategories(podcasts, 'podcasts');
    searchInCategories(publishers, 'publishers');
    searchInCategories(advertisers, 'advertisers');

    return results;
}

/**
 * Get statistics summary
 * @returns {Object} Stats from all datasets
 */
function getStats() {
    return {
        adNetworks: adNetworks.meta || {},
        contentCreators: contentCreators.stats || {},
        developers: developers.stats || {},
        freelancers: freelancers.stats || {},
        influencers: influencers.stats || {},
        podcasts: podcasts.stats || {},
        publishers: publishers.stats || {},
        advertisers: advertisers.stats || {},
    };
}

module.exports = {
    // Data getters
    getAdNetworks,
    getContentCreators,
    getDevelopers,
    getFreelancers,
    getInfluencers,
    getPodcasts,
    getPublishers,
    getAdvertisers,
    getAll,

    // Utility functions
    search,
    getStats,

    // Direct data access
    adNetworks,
    contentCreators,
    developers,
    freelancers,
    influencers,
    podcasts,
    publishers,
    advertisers,
};
