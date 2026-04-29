/**
 * monetizedev (ESM)
 * Comprehensive database of 500+ ad networks, monetization platforms, and digital creator tools.
 * 
 * @see https://monetizedev.com
 * @license MIT
 */

import { createRequire } from 'module';
const require = createRequire(import.meta.url);

export const adNetworks = require('./data/ad-networks.json');
export const contentCreators = require('./data/content-creators.json');
export const developers = require('./data/developers.json');
export const freelancers = require('./data/freelancers.json');
export const influencers = require('./data/influencers.json');
export const podcasts = require('./data/podcasts.json');
export const publishers = require('./data/publishers.json');
export const advertisers = require('./data/advertisers.json');

export function getAdNetworks() { return adNetworks; }
export function getContentCreators() { return contentCreators; }
export function getDevelopers() { return developers; }
export function getFreelancers() { return freelancers; }
export function getInfluencers() { return influencers; }
export function getPodcasts() { return podcasts; }
export function getPublishers() { return publishers; }
export function getAdvertisers() { return advertisers; }

export function getAll() {
    return { adNetworks, contentCreators, developers, freelancers, influencers, podcasts, publishers, advertisers };
}

export function search(query) {
    const q = query.toLowerCase();
    const results = [];

    const searchInCategories = (data, source) => {
        const categories = data.categories || [];
        categories.forEach(cat => {
            const platforms = cat.platforms || cat.networks || [];
            platforms.forEach(platform => {
                if (platform.name && platform.name.toLowerCase().includes(q)) {
                    results.push({ ...platform, category: cat.name, source });
                }
            });
        });
    };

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

export function getStats() {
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

export default {
    adNetworks, contentCreators, developers, freelancers, influencers, podcasts, publishers, advertisers,
    getAdNetworks, getContentCreators, getDevelopers, getFreelancers, getInfluencers, getPodcasts, getPublishers, getAdvertisers,
    getAll, search, getStats,
};
