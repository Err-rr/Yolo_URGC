interface RouteMetrics {
 eta_hm: number; // Heat Mitigation Efficiency
 gamma_idx: number; // Green Connectivity Index
 compliance: number; // DDA Compliance %
 temp_drop: string; // Estimated Temperature Drop
 distance_km?: number; // Route distance
 total_trees?: number; // Total trees recommended
 trees_per_km?: number; // Trees per kilometer
}

interface MetricsPanelProps {
 metrics: RouteMetrics | null;
 loading?: boolean;
}

export default function MetricsPanel({ metrics, loading }: MetricsPanelProps) {
 if (!metrics && !loading) {
 return (
 <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-xl">
 <h3 className="mb-4 text-xs font-semibold tracking-widest text-white/70">
 ROUTE ANALYSIS
 </h3>
 <p className="text-sm text-white/50">Click two points to calculate optimal green corridor</p>
 </div>
 );
 }

 if (loading) {
 return (
 <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-xl">
 <h3 className="mb-4 text-xs font-semibold tracking-widest text-white/70">
 ANALYZING ROUTE...
 </h3>
 <div className="animate-pulse space-y-4">
 <div className="h-20 bg-white/10 rounded-lg"></div>
 <div className="h-20 bg-white/10 rounded-lg"></div>
 <div className="h-20 bg-white/10 rounded-lg"></div>
 <div className="h-20 bg-white/10 rounded-lg"></div>
 </div>
 </div>
 );
 }

 return (
 <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-xl">
 <h3 className="mb-6 text-xs font-semibold tracking-widest text-white/70">
 ENGINEERING METRICS
 </h3>

 <div className="space-y-4">
 {/* Heat Mitigation Efficiency */}
 <div className="rounded-lg border border-teal-400/20 bg-gradient-to-br from-teal-500/10 to-transparent p-4">
 <div className="flex items-baseline justify-between">
 <div>
 <p className="text-xs text-white/60 mb-1">η<sub>HM</sub> - Heat Mitigation</p>
 <p className="text-2xl font-bold text-teal-400">{metrics.eta_hm.toFixed(2)}</p>
 </div>
 <div className="text-right">
 <p className="text-xs text-white/40">Efficiency</p>
 <p className="text-xs font-mono text-white/60">ΔT·A/C</p>
 </div>
 </div>
 <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
 <div 
 className="h-full bg-gradient-to-r from-teal-500 to-teal-300 rounded-full"
 style={{ width: `${Math.min(metrics.eta_hm * 100, 100)}%` }}
 ></div>
 </div>
 </div>

 {/* Green Connectivity Index */}
 <div className="rounded-lg border border-emerald-400/20 bg-gradient-to-br from-emerald-500/10 to-transparent p-4">
 <div className="flex items-baseline justify-between">
 <div>
 <p className="text-xs text-white/60 mb-1">Γ<sub>idx</sub> - Connectivity</p>
 <p className="text-2xl font-bold text-emerald-400">{metrics.gamma_idx.toFixed(2)}</p>
 </div>
 <div className="text-right">
 <p className="text-xs text-white/40">Network Score</p>
 <p className="text-xs font-mono text-white/60">Σ(AᵢAⱼ/d²)</p>
 </div>
 </div>
 <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
 <div 
 className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300 rounded-full"
 style={{ width: `${Math.min(metrics.gamma_idx * 100, 100)}%` }}
 ></div>
 </div>
 </div>

 {/* DDA Compliance */}
 <div className={`rounded-lg border p-4 ${
 metrics.compliance >= 90 
 ? 'border-green-400/20 bg-gradient-to-br from-green-500/10 to-transparent' 
 : 'border-yellow-400/20 bg-gradient-to-br from-yellow-500/10 to-transparent'
 }`}>
 <div className="flex items-baseline justify-between">
 <div>
 <p className="text-xs text-white/60 mb-1">Φ<sub>reg</sub> - DDA Compliance</p>
 <p className={`text-2xl font-bold ${metrics.compliance >= 90 ? 'text-green-400' : 'text-yellow-400'}`}>
 {metrics.compliance.toFixed(1)}%
 </p>
 </div>
 <div className="text-right">
 <p className="text-xs text-white/40">Regulatory</p>
 <p className="text-xs font-mono text-white/60">P(L|Zone)</p>
 </div>
 </div>
 <div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden">
 <div 
 className={`h-full rounded-full ${
 metrics.compliance >= 90 
 ? 'bg-gradient-to-r from-green-500 to-green-300' 
 : 'bg-gradient-to-r from-yellow-500 to-yellow-300'
 }`}
 style={{ width: `${metrics.compliance}%` }}
 ></div>
 </div>
 </div>

 {/* Projected Cooling - Hero Metric */}
 <div className="rounded-lg border border-cyan-400/30 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-transparent p-6">
 <div className="text-center">
 <p className="text-xs text-white/60 mb-2 tracking-wide">PROJECTED COOLING</p>
 <p className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-400">
 {metrics.temp_drop}
 </p>
 <p className="text-xs font-mono text-white/50 mt-2">ΔT = α·ln(1 + NDVI<sub>new</sub>)</p>
 </div>
 </div>

 {/* Distance Info */}
 {metrics.distance_km && (
 <div className="rounded-lg border border-white/10 bg-white/5 p-3">
 <div className="flex justify-between items-center">
 <p className="text-xs text-white/60">Route Distance</p>
 <p className="text-sm font-semibold text-white">{metrics.distance_km.toFixed(2)} km</p>
 </div>
 </div>
 )}

 {/* Tree Recommendations */}
 {metrics.total_trees && metrics.total_trees > 0 && metrics && (
 <div className="rounded-lg border border-green-400/30 bg-gradient-to-br from-green-500/10 to-transparent p-4">
 <div className="flex items-center gap-2 mb-3">
 <span className="text-2xl">🌳</span>
 <div>
 <p className="text-xs text-white/60">Tree Planting Target</p>
 <p className="text-2xl font-bold text-green-400">{metrics!.total_trees}</p>
 </div>
 </div>
 <div className="flex justify-between text-xs">
 <span className="text-white/50">Density</span>
 <span className="text-green-300 font-semibold">{metrics!.trees_per_km} trees/km</span>
 </div>
 <p className="text-xs text-white/40 mt-2">AI-optimized based on route context</p>
 </div>
 )}
 </div>
 </div>
 );
}
