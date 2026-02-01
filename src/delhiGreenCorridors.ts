/**
 * Predefined Green Corridor Locations across Delhi
 * Each location includes coordinates and suggested green interventions
 */

export interface GreenCorridorLocation {
 id: string;
 name: string;
 lat: number;
 lng: number;
 interventions: string[];
 description: string;
 priority: 'high' | 'medium' | 'low';
}

export const delhiGreenCorridors: GreenCorridorLocation[] = [
 {
 id: 'kashmere-gate',
 name: 'Kashmere Gate Metro & ISBT',
 lat: 28.6692,
 lng: 77.2289,
 interventions: ['Tree Canopy Expansion', 'Shaded Walkways', 'Vertical Gardens'],
 description: 'Major transit hub requiring green infrastructure for pedestrian comfort',
 priority: 'high'
 },
 {
 id: 'rajiv-chowk',
 name: 'Rajiv Chowk Metro',
 lat: 28.6328,
 lng: 77.2197,
 interventions: ['Urban Tree Plantation', 'Green Bus Shelters', 'Cycle Paths'],
 description: 'Central metro station with high footfall needing shade and greenery',
 priority: 'high'
 },
 {
 id: 'connaught-place',
 name: 'Connaught Place',
 lat: 28.6315,
 lng: 77.2167,
 interventions: ['Pocket Parks', 'Street Trees', 'Green Facades'],
 description: 'Commercial center requiring cooling through strategic green interventions',
 priority: 'high'
 },
 {
 id: 'ndls',
 name: 'New Delhi Railway Station',
 lat: 28.6414,
 lng: 77.2197,
 interventions: ['Green Roof Gardens', 'Tree-lined Pathways', 'Urban Nursery'],
 description: 'Major railway station needing green buffer zones and cooling',
 priority: 'high'
 },
 {
 id: 'anand-vihar',
 name: 'Anand Vihar Hub',
 lat: 28.6469,
 lng: 77.3158,
 interventions: ['Shaded Walkways', 'Urban Forest Patches', 'Green Parking Areas'],
 description: 'Transport hub requiring comprehensive green infrastructure',
 priority: 'medium'
 },
 {
 id: 'hauz-khas',
 name: 'Hauz Khas Metro Station',
 lat: 28.5494,
 lng: 77.2062,
 interventions: ['Heritage Garden Integration', 'Tree Canopy', 'Green Corridors'],
 description: 'Cultural hub with potential for heritage-integrated green spaces',
 priority: 'medium'
 },
 {
 id: 'chandni-chowk',
 name: 'Chandni Chowk',
 lat: 28.6506,
 lng: 77.2303,
 interventions: ['Vertical Gardens', 'Shaded Market Pathways', 'Rooftop Gardens'],
 description: 'Historic market area needing innovative vertical greening',
 priority: 'high'
 },
 {
 id: 'sadar-bazar',
 name: 'Sadar Bazar',
 lat: 28.6595,
 lng: 77.2183,
 interventions: ['Street Tree Plantation', 'Green Facades', 'Shaded Rest Areas'],
 description: 'Dense commercial area requiring heat mitigation through greenery',
 priority: 'medium'
 },
 {
 id: 'sarojini-nagar',
 name: 'Sarojini Nagar Market',
 lat: 28.5753,
 lng: 77.1953,
 interventions: ['Tree Canopy Expansion', 'Green Bus Stops', 'Urban Nursery'],
 description: 'Popular market requiring shade and pedestrian comfort improvements',
 priority: 'medium'
 },
 {
 id: 'lajpat-nagar',
 name: 'Lajpat Nagar',
 lat: 28.5678,
 lng: 77.2432,
 interventions: ['Street Trees', 'Cycle Paths', 'Green Market Integration'],
 description: 'Residential-commercial area needing green mobility infrastructure',
 priority: 'medium'
 },
 {
 id: 'karol-bagh',
 name: 'Karol Bagh',
 lat: 28.6510,
 lng: 77.1910,
 interventions: ['Urban Tree Plantation', 'Shaded Walkways', 'Pocket Parks'],
 description: 'Dense urban area requiring strategic green interventions',
 priority: 'medium'
 },
 {
 id: 'seelampur',
 name: 'Seelampur',
 lat: 28.6711,
 lng: 77.2697,
 interventions: ['Community Gardens', 'Street Trees', 'Green Play Areas'],
 description: 'Residential area needing community-focused green spaces',
 priority: 'low'
 },
 {
 id: 'laxmi-nagar',
 name: 'Laxmi Nagar',
 lat: 28.6355,
 lng: 77.2771,
 interventions: ['Tree-lined Streets', 'Green Bus Shelters', 'Urban Nursery'],
 description: 'Commercial hub requiring shade and air quality improvement',
 priority: 'medium'
 },
 {
 id: 'uttam-nagar',
 name: 'Uttam Nagar',
 lat: 28.6219,
 lng: 77.0689,
 interventions: ['Community Parks', 'Street Plantation', 'Green Schools'],
 description: 'Residential area needing accessible green infrastructure',
 priority: 'low'
 },
 {
 id: 'sangam-vihar',
 name: 'Sangam Vihar',
 lat: 28.5019,
 lng: 77.2481,
 interventions: ['Urban Forestry', 'Green Community Centers', 'Tree Plantation Drives'],
 description: 'Dense settlement requiring large-scale greening initiatives',
 priority: 'low'
 },
 {
 id: 'india-gate',
 name: 'India Gate',
 lat: 28.6129,
 lng: 77.2295,
 interventions: ['Heritage Garden Enhancement', 'Tree Canopy Expansion', 'Green Pathways'],
 description: 'Iconic landmark with existing greenery needing enhancement',
 priority: 'high'
 },
 {
 id: 'kartavya-path',
 name: 'Kartavya Path',
 lat: 28.6143,
 lng: 77.2093,
 interventions: ['Boulevard Tree Enhancement', 'Green Medians', 'Shaded Seating'],
 description: 'Ceremonial avenue with potential for model green corridor',
 priority: 'high'
 },
 {
 id: 'majnu-ka-tilla',
 name: 'Majnu-ka-tilla',
 lat: 28.7089,
 lng: 77.2244,
 interventions: ['Riverfront Greening', 'Street Trees', 'Green Markets'],
 description: 'Riverfront area requiring ecological restoration and greening',
 priority: 'medium'
 },
 {
 id: 'bharat-mandapam',
 name: 'Bharat Mandapam',
 lat: 28.6229,
 lng: 77.2437,
 interventions: ['Green Plaza Integration', 'Tree Plantation', 'Vertical Gardens'],
 description: 'Modern convention center requiring integrated green infrastructure',
 priority: 'high'
 }
];

// Helper function to get corridors by priority
export const getCorridorsByPriority = (priority: 'high' | 'medium' | 'low') => {
 return delhiGreenCorridors.filter(c => c.priority === priority);
};

// Helper function to get random intervention from a corridor
export const getRandomIntervention = (corridor: GreenCorridorLocation) => {
 const randomIndex = Math.floor(Math.random() * corridor.interventions.length);
 return corridor.interventions[randomIndex];
};
