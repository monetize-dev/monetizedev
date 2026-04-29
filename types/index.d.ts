/**
 * monetizedev - TypeScript Definitions
 * Comprehensive database of 500+ ad networks, monetization platforms, and digital creator tools.
 */

export interface Platform {
    name: string;
    domain: string;
    bestOf: string;
    verified: boolean;
    popularity: 'Extremely High' | 'Very High' | 'High' | 'Medium' | 'Low';
    revenueModel?: string;
    pricingModel?: string;
    feeStructure?: string;
    features: string[];
    requirements?: string;
    paymentMethods?: string;
    minimumWithdraw?: string;
    paymentCycle?: string;
    fillRate?: string;
    approvalCriteria?: string;
    adFormats?: string;
    minPayout?: string;
    avgRate?: string;
    minBudget?: string;
}

export interface Category {
    id: string;
    name: string;
    icon?: string;
    iconColor?: string;
    description: string;
    platforms?: Platform[];
    networks?: Platform[];
}

export interface Stats {
    totalPlatforms: number;
    totalCategories: number;
    [key: string]: string | number;
}

export interface PlatformData {
    stats?: Stats;
    categories: Category[];
}

export interface AdNetworkMeta {
    title: string;
    description: string;
    lastUpdated: string;
    source: string;
    totalNetworks: number;
    totalCategories: number;
}

export interface AdNetworkData {
    meta: AdNetworkMeta;
    directory: Record<string, any>;
    detailed: Category[];
}

export interface SearchResult extends Platform {
    category: string;
    source: string;
}

export interface AllStats {
    adNetworks: AdNetworkMeta;
    contentCreators: Stats;
    developers: Stats;
    freelancers: Stats;
    influencers: Stats;
    podcasts: Stats;
    publishers: Stats;
    advertisers: Stats;
}

export interface AllData {
    adNetworks: AdNetworkData;
    contentCreators: PlatformData;
    developers: PlatformData;
    freelancers: PlatformData;
    influencers: PlatformData;
    podcasts: PlatformData;
    publishers: PlatformData;
    advertisers: PlatformData;
}

// Data getters
export function getAdNetworks(): AdNetworkData;
export function getContentCreators(): PlatformData;
export function getDevelopers(): PlatformData;
export function getFreelancers(): PlatformData;
export function getInfluencers(): PlatformData;
export function getPodcasts(): PlatformData;
export function getPublishers(): PlatformData;
export function getAdvertisers(): PlatformData;
export function getAll(): AllData;

// Utilities
export function search(query: string): SearchResult[];
export function getStats(): AllStats;

// Direct data access
export const adNetworks: AdNetworkData;
export const contentCreators: PlatformData;
export const developers: PlatformData;
export const freelancers: PlatformData;
export const influencers: PlatformData;
export const podcasts: PlatformData;
export const publishers: PlatformData;
export const advertisers: PlatformData;
