/**
 * Street View Service - Mock database for Delhi locations
 * Simulates Google Street View without API key
 */

export interface MockLocation {
 id: string;
 name: string;
 coords: {
 lat: number;
 lng: number;
 };
 originalImageUrl: string;
 greenInterventionUrl: string;
 description: string;
}

/**
 * Delhi hotspots with actual street view images
 */
export const DELHI_HOTSPOTS: MockLocation[] = [
 {
 id: 'connaught-place',
 name: 'Connaught Place',
 coords: { lat: 28.6315, lng: 77.2167 },
 originalImageUrl: '/data_img/connaught-place-market-delhi-shopping-guid.jpeg',
 greenInterventionUrl: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800',
 description: 'Iconic shopping district with colonial architecture',
 },
 {
 id: 'chandni-chowk',
 name: 'Chandni Chowk',
 coords: { lat: 28.6506, lng: 77.2303 },
 originalImageUrl: 'https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800',
 greenInterventionUrl: 'https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=800',
 description: 'Congested market area - Old Delhi',
 },
 {
 id: 'ring-road',
 name: 'Outer Ring Road',
 coords: { lat: 28.5562, lng: 77.1000 },
 originalImageUrl: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800',
 greenInterventionUrl: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800',
 description: 'Wide concrete highway with minimal greenery',
 },
 {
 id: 'dwarka',
 name: 'Sector 14 Dwarka',
 coords: { lat: 28.5921, lng: 77.0460 },
 originalImageUrl: 'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=800',
 greenInterventionUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
 description: 'Residential colony with planned layout',
 },
 {
 id: 'okhla',
 name: 'Okhla Industrial Area',
 coords: { lat: 28.5355, lng: 77.2750 },
 originalImageUrl: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800',
 greenInterventionUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=800',
 description: 'Industrial zone with high pollution',
 },
];

/**
 * Default fallback image for unknown locations
 */
const DEFAULT_STREET_VIEW = {
 originalImageUrl: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800',
 greenInterventionUrl: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?w=800',
};

/**
 * Calculate distance between two coordinates using Haversine formula
 * @returns Distance in kilometers
 */
function calculateDistance(
 lat1: number,
 lng1: number,
 lat2: number,
 lng2: number
): number {
 const R = 6371; // Earth's radius in km
 const dLat = ((lat2 - lat1) * Math.PI) / 180;
 const dLng = ((lng2 - lng1) * Math.PI) / 180;

 const a =
 Math.sin(dLat / 2) * Math.sin(dLat / 2) +
 Math.cos((lat1 * Math.PI) / 180) *
 Math.cos((lat2 * Math.PI) / 180) *
 Math.sin(dLng / 2) *
 Math.sin(dLng / 2);

 const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
 return R * c;
}

/**
 * Get nearest street view image for a clicked location
 * @param lat Latitude of clicked point
 * @param lng Longitude of clicked point
 * @returns Street view URLs (original and green intervention)
 */
export function getNearestStreetView(lat: number, lng: number): {
 location: MockLocation | null;
 originalImageUrl: string;
 greenInterventionUrl: string;
 distance: number;
} {
 let nearestLocation: MockLocation | null = null;
 let minDistance = Infinity;

 // Find the nearest hotspot
 for (const location of DELHI_HOTSPOTS) {
 const distance = calculateDistance(
 lat,
 lng,
 location.coords.lat,
 location.coords.lng
 );

 if (distance < minDistance) {
 minDistance = distance;
 nearestLocation = location;
 }
 }

 // If nearest location is within 2km, return it
 if (nearestLocation && minDistance < 2) {
 return {
 location: nearestLocation,
 originalImageUrl: nearestLocation.originalImageUrl,
 greenInterventionUrl: nearestLocation.greenInterventionUrl,
 distance: minDistance,
 };
 }

 // Otherwise, return default Delhi road image
 return {
 location: null,
 originalImageUrl: DEFAULT_STREET_VIEW.originalImageUrl,
 greenInterventionUrl: DEFAULT_STREET_VIEW.greenInterventionUrl,
 distance: minDistance,
 };
}

/**
 * Get all available hotspots (for debugging/UI display)
 */
export function getAllHotspots(): MockLocation[] {
 return DELHI_HOTSPOTS;
}
