import { useState } from 'react';
import { X, ThumbsUp, MessageSquare } from 'lucide-react';
import CityMap from './CityMap';
import MetricsPanel from './MetricsPanel';
import { mockMetrics } from '../mockData';
import { getNearestStreetView } from '../services/StreetViewService';

interface ProposedCorridor {
 id: string;
 startPoint: { lat: number; lng: number; name: string };
 endPoint: { lat: number; lng: number; name: string };
 interventions: string[];
 votes: number;
 comments: string[];
 createdAt: Date;
 treeRecommendations?: {
 reasoning?: string;
 primary_trees?: string[];
 secondary_trees?: string[];
 shrubs?: string[];
 planting_strategy?: string;
 } | null;
}

export default function Dashboard() {
 const [viewMode, setViewMode] = useState<'routing' | 'corridors'>('routing');
 const [showResults, setShowResults] = useState(false);
 const [locationData, setLocationData] = useState<{
 area: string;
 pincode: string;
 lat: number;
 lng: number;
 } | null>(null);

 const [proposedCorridors, setProposedCorridors] = useState<ProposedCorridor[]>([]);
 const [currentCorridor, setCurrentCorridor] = useState<ProposedCorridor | null>(null);
 const [routeMetrics, setRouteMetrics] = useState<{
 eta_hm: number;
 gamma_idx: number;
 compliance: number;
 temp_drop: string;
 distance_km?: number;
 } | null>(null);
 const [calculatingRoute, setCalculatingRoute] = useState(false);

 // Location click handler disabled - always in routing mode
 const handleLocationClick = (data: {
 area: string;
 pincode: string;
 lat: number;
 lng: number;
 }) => {
 // Disabled - map is always in routing mode
 return;
 };



 const handleCorridorCreated = (corridor: ProposedCorridor, metrics?: any) => {
 setProposedCorridors(prev => [...prev, corridor]);
 setCurrentCorridor(corridor);
 setShowResults(true);
 setLocationData(null); // Clear location view
 
 // Update metrics if provided
 if (metrics) {
 setRouteMetrics(metrics);
 setCalculatingRoute(false);
 }
 };

 const handleVote = (corridorId: string) => {
 setProposedCorridors(prev => 
 prev.map(c => c.id === corridorId ? { ...c, votes: c.votes + 1 } : c)
 );
 if (currentCorridor?.id === corridorId) {
 setCurrentCorridor(prev => prev ? { ...prev, votes: prev.votes + 1 } : null);
 }
 };

 const handleComment = (corridorId: string, comment: string) => {
 setProposedCorridors(prev => 
 prev.map(c => c.id === corridorId ? { ...c, comments: [...c.comments, comment] } : c)
 );
 if (currentCorridor?.id === corridorId) {
 setCurrentCorridor(prev => prev ? { ...prev, comments: [...prev.comments, comment] } : null);
 }
 };

 return (
 <div className="relative min-h-screen w-full overflow-hidden bg-black">
 <div className="pointer-events-none absolute inset-0">
 <div className="absolute left-0 top-0 h-full w-[40%] bg-[radial-gradient(circle_at_left,rgba(0,180,200,0.12),transparent_60%)]" />
 </div>

 <div className="relative z-10 grid min-h-screen grid-cols-12 gap-6 px-4 py-6 lg:px-8">
 <aside className="col-span-12 lg:col-span-3 space-y-6">
 {/* View Mode Selector */}
 <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-xl">
 <h3 className="mb-4 text-xs font-semibold tracking-widest text-white/70">
 VIEW MODE
 </h3>

 <div className="space-y-2">
 <button
 onClick={() => setViewMode('routing')}
 className={`w-full rounded-lg py-2.5 text-sm font-semibold transition ${
 viewMode === 'routing'
 ? 'bg-teal-400 text-black'
 : 'bg-white/10 text-white/70 hover:bg-white/20'
 }`}
 >
 ️ Route Planning
 </button>
 <button
 onClick={() => setViewMode('corridors')}
 className={`w-full rounded-lg py-2.5 text-sm font-semibold transition ${
 viewMode === 'corridors'
 ? 'bg-teal-400 text-black'
 : 'bg-white/10 text-white/70 hover:bg-white/20'
 }`}
 >
 Green Corridors View
 </button>
 </div>
 </div>

 {/* Metrics Panel */}
 <MetricsPanel metrics={routeMetrics} loading={calculatingRoute} />
 </aside>

 <main className="col-span-12 flex items-center justify-center lg:col-span-9">
 <div className="w-full">
 <CityMap 
 layers={{ greenCorridors: false }}
 viewMode={viewMode}
 weights={{ 
 heat: 0.7, 
 connectivity: 0.45,
 budget: 0.5 
 }}
 onRouteCalculating={() => {
 setCalculatingRoute(true);
 setRouteMetrics(null);
 }} 
 onCorridorCreated={handleCorridorCreated}
 proposedCorridors={proposedCorridors}
 />
 </div>
 </main>
 </div>

 {/* Sidebar - Location Details OR Corridor Voting */}
 {showResults && (
 <div className="fixed inset-0 z-50 flex justify-end">
 <div
 onClick={() => setShowResults(false)}
 className="absolute inset-0 bg-black/60"
 />

 <div className="relative h-full w-full lg:w-[40vw] bg-[#0b0f14] p-6 shadow-2xl overflow-y-auto">
 <button
 onClick={() => setShowResults(false)}
 className="absolute right-4 top-4 text-white/60 hover:text-white z-10"
 >
 <X />
 </button>

 {/* Location Details View */}
 {locationData && !currentCorridor && (
 <>
 <h2 className="mb-6 text-lg font-semibold text-white">
 Location Analysis
 </h2>

 <div className="mb-6 space-y-3">
 <div className="rounded-lg border border-white/10 bg-white/5 p-4">
 <div className="text-xs text-white/50">Area</div>
 <div className="mt-1 text-lg font-semibold text-white">
 {locationData.area}
 </div>
 </div>
 <div className="grid grid-cols-2 gap-3">
 <div className="rounded-lg border border-white/10 bg-white/5 p-4">
 <div className="text-xs text-white/50">Pincode</div>
 <div className="mt-1 text-lg font-semibold text-teal-300">
 {locationData.pincode}
 </div>
 </div>
 <div className="rounded-lg border border-white/10 bg-white/5 p-4">
 <div className="text-xs text-white/50">Coordinates</div>
 <div className="mt-1 text-xs font-mono text-white">
 {locationData.lat.toFixed(4)}, {locationData.lng.toFixed(4)}
 </div>
 </div>
 </div>
 </div>

 <h3 className="mb-4 text-sm font-semibold text-white/70">
 Environmental Impact Analysis
 </h3>

 <div className="grid grid-cols-2 gap-4 mb-6">
 <Metric label="η_HM Score" value={mockMetrics.hmScore} />
 <Metric label="Temp Drop" value={`${mockMetrics.tempDrop}°C`} />
 <div className="col-span-2">
 <Metric label="Est. Cost" value={`$${mockMetrics.costEstimate}M`} />
 </div>
 </div>

 <button 
 onClick={() => setShowResults(false)}
 className="mt-6 w-full rounded-lg bg-teal-400 py-3 text-sm font-semibold text-black transition hover:bg-teal-300"
 >
 Close & Plan Corridor
 </button>
 </>
 )}

 {/* Corridor Voting View */}
 {currentCorridor && (
 <>
 <h2 className="mb-6 text-lg font-semibold text-white">
 Proposed Green Corridor
 </h2>

 <div className="space-y-4 mb-6">
 <div className="rounded-lg border border-teal-400/30 bg-teal-400/5 p-4">
 <div className="text-xs text-teal-300 mb-2">Route Details</div>
 <div className="text-sm text-white/90">
 <strong>From:</strong> {currentCorridor.startPoint.name}
 </div>
 <div className="text-sm text-white/90">
 <strong>To:</strong> {currentCorridor.endPoint.name}
 </div>
 </div>

 <div className="rounded-lg border border-white/10 bg-white/5 p-4">
 <div className="text-xs text-white/50 mb-3">Proposed Interventions</div>
 <div className="space-y-1">
 {currentCorridor.interventions.map((intervention, i) => {
 // Check if it's a section header
 if (intervention.includes('═══')) {
 return (
 <div key={i} className="text-xs font-bold text-teal-300 mt-3 mb-2 border-t border-teal-400/30 pt-2">
 {intervention.replace(/═══/g, '').trim()}
 </div>
 );
 }
 // Check if it's a category header (with emoji)
 if (intervention.match(/^(🌳|🌲|🌿|📋)/)) {
 return (
 <div key={i} className="text-xs font-semibold text-green-300 mt-2">
 {intervention}
 </div>
 );
 }
 // Check if it's a sub-item (starts with spaces or bullets)
 if (intervention.trim().startsWith('•') || intervention.trim().startsWith('▸') || intervention.match(/^\s+•/)) {
 return (
 <div key={i} className="text-xs text-white/70 ml-3">
 {intervention.trim()}
 </div>
 );
 }
 // Check if it's labeled content (e.g., "Reasoning:", "Strategy:")
 if (intervention.includes('Reasoning:') || intervention.includes('Strategy:')) {
 return (
 <div key={i} className="text-xs text-yellow-200 bg-yellow-500/10 p-2 rounded mt-2">
 {intervention}
 </div>
 );
 }
 // Regular intervention
 return (
 <div key={i} className="flex items-start gap-2 text-sm text-white/90">
 <span className="text-teal-300">•</span>
 <span>{intervention}</span>
 </div>
 );
 })}
 </div>
 </div>

 {/* Tree Recommendations from LLM */}
 {currentCorridor.treeRecommendations && (
 <>
 {currentCorridor.treeRecommendations.reasoning && (
 <div className="rounded-lg border border-yellow-500/30 bg-yellow-500/5 p-4">
 <div className="flex items-center gap-2 mb-2">
 <span className="text-lg">🧠</span>
 <div className="text-xs font-semibold text-yellow-300">AI Analysis</div>
 </div>
 <p className="text-sm text-white/80 leading-relaxed">
 {currentCorridor.treeRecommendations.reasoning}
 </p>
 </div>
 )}

 {currentCorridor.treeRecommendations.primary_trees && currentCorridor.treeRecommendations.primary_trees.length > 0 && (
 <div className="rounded-lg border border-green-500/30 bg-green-500/5 p-4">
 <div className="flex items-center gap-2 mb-3">
 <span className="text-lg">🌳</span>
 <div className="text-xs font-semibold text-green-300">Recommended Trees</div>
 </div>
 <div className="space-y-2">
 {currentCorridor.treeRecommendations.primary_trees.map((tree, i) => (
 <div key={i} className="flex items-start gap-2 text-sm text-white/90">
 <span className="text-green-400">▸</span>
 <span>{tree}</span>
 </div>
 ))}
 </div>
 </div>
 )}

 {currentCorridor.treeRecommendations.planting_strategy && (
 <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
 <div className="flex items-center gap-2 mb-2">
 <span className="text-lg">📋</span>
 <div className="text-xs font-semibold text-blue-300">Implementation Plan</div>
 </div>
 <p className="text-sm text-white/80 leading-relaxed">
 {currentCorridor.treeRecommendations.planting_strategy}
 </p>
 </div>
 )}
 </>
 )}

 <div className="flex gap-3">
 <button
 onClick={() => handleVote(currentCorridor.id)}
 className="flex-1 rounded-lg border border-teal-400/50 bg-teal-400/10 py-3 text-sm font-semibold text-teal-300 transition hover:bg-teal-400/20 flex items-center justify-center gap-2"
 >
 <ThumbsUp size={16} />
 Vote ({currentCorridor.votes})
 </button>
 <button
 onClick={() => {
 const comment = prompt('Add your suggestion:');
 if (comment) handleComment(currentCorridor.id, comment);
 }}
 className="flex-1 rounded-lg border border-white/20 bg-white/5 py-3 text-sm font-semibold text-white/70 transition hover:bg-white/10 flex items-center justify-center gap-2"
 >
 <MessageSquare size={16} />
 Comment ({currentCorridor.comments.length})
 </button>
 </div>

 {currentCorridor.comments.length > 0 && (
 <div className="rounded-lg border border-white/10 bg-white/5 p-4">
 <div className="text-xs text-white/50 mb-3">Community Feedback</div>
 <div className="space-y-2 max-h-40 overflow-y-auto">
 {currentCorridor.comments.map((comment, i) => (
 <div key={i} className="text-sm text-white/80 p-2 bg-white/5 rounded">
 {comment}
 </div>
 ))}
 </div>
 </div>
 )}
 </div>

 <button 
 onClick={() => setShowResults(false)}
 className="w-full rounded-lg bg-teal-400 py-3 text-sm font-semibold text-black transition hover:bg-teal-300"
 >
 Close & View on Map
 </button>
 </>
 )}
 </div>
 </div>
 )}
 </div>
 );
}

function Metric({ label, value }: { label: string; value: string | number }) {
 return (
 <div className="rounded-lg border border-white/10 bg-white/5 p-4">
 <div className="text-xs text-white/50">{label}</div>
 <div className="mt-1 text-xl font-bold text-teal-300">{value}</div>
 </div>
 );
}
