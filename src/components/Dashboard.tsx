import { useState } from 'react';
import { Layers, X } from 'lucide-react';
import ImageComparisonSlider from './ImageComparisonSlider';
import { mockMetrics } from '../mockData';

export default function Dashboard() {
  const [thermalLayer, setThermalLayer] = useState(true);
  const [greenIndex, setGreenIndex] = useState(false);
  const [zoning, setZoning] = useState(false);
  const [heatMitigation, setHeatMitigation] = useState(70);
  const [connectivity, setConnectivity] = useState(45);
  const [showResults, setShowResults] = useState(false);

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-full w-[40%] bg-[radial-gradient(circle_at_left,rgba(0,180,200,0.12),transparent_60%)]" />
      </div>

      <div className="relative z-10 grid min-h-screen grid-cols-12 gap-6 px-4 py-6 lg:px-8">
        <aside className="col-span-12 lg:col-span-3">
          <div className="rounded-xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 shadow-xl">
            <h3 className="mb-6 text-xs font-semibold tracking-widest text-white/70">
              LAYER CONTROL
            </h3>

            <div className="space-y-4">
              {[
                { label: 'Thermal Map', value: thermalLayer, set: setThermalLayer },
                { label: 'Green Index', value: greenIndex, set: setGreenIndex },
                { label: 'Zoning', value: zoning, set: setZoning },
              ].map(({ label, value, set }) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm text-white/70">{label}</span>
                  <button
                    onClick={() => set(!value)}
                    className={`h-6 w-11 rounded-full transition ${
                      value ? 'bg-teal-400/70' : 'bg-white/20'
                    }`}
                  >
                    <div
                      className={`h-4 w-4 rounded-full bg-white transition-transform ${
                        value ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>

            <div className="my-6 h-px bg-white/10" />

            <h3 className="mb-4 text-xs font-semibold tracking-widest text-white/70">
              OPTIMIZATION WEIGHTS
            </h3>

            <div className="space-y-5">
              {[
                {
                  label: 'Heat Mitigation',
                  value: heatMitigation,
                  set: setHeatMitigation,
                },
                {
                  label: 'Connectivity',
                  value: connectivity,
                  set: setConnectivity,
                },
              ].map(({ label, value, set }) => (
                <div key={label}>
                  <div className="mb-2 flex justify-between text-xs text-white/60">
                    <span>{label}</span>
                    <span className="text-teal-300">{value}%</span>
                  </div>
                  <input
                    type="range"
                    value={value}
                    onChange={(e) => set(+e.target.value)}
                    className="w-full accent-teal-400"
                  />
                </div>
              ))}
            </div>

            <button className="mt-6 w-full rounded-lg bg-teal-400 py-3 text-sm font-semibold text-black transition hover:bg-teal-300">
              Run Stochastic Solver
            </button>
          </div>
        </aside>

        <main className="col-span-12 flex items-center justify-center lg:col-span-9">
          <div
            onClick={() => setShowResults(true)}
            className="flex h-[60vh] w-full cursor-pointer flex-col items-center justify-center rounded-xl border border-white/10 bg-white/5 text-center backdrop-blur transition hover:border-teal-400/40"
          >
            <Layers size={80} className="text-white/40" />
            <p className="mt-4 text-sm text-white/60">
              Click on the map to view simulation results
            </p>
          </div>
        </main>
      </div>

      {showResults && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            onClick={() => setShowResults(false)}
            className="absolute inset-0 bg-black/60"
          />

          <div className="relative h-full w-full lg:w-[40vw] bg-[#0b0f14] p-6 shadow-2xl">
            <button
              onClick={() => setShowResults(false)}
              className="absolute right-4 top-4 text-white/60 hover:text-white"
            >
              <X />
            </button>

            <h2 className="mb-6 text-lg font-semibold text-white">
              Simulation Results
            </h2>

            <div className="grid grid-cols-2 gap-4">
              <Metric label="η_HM Score" value={mockMetrics.hmScore} />
              <Metric label="Temp Drop" value={`${mockMetrics.tempDrop}°C`} />
              <div className="col-span-2">
                <Metric
                  label="Cost Estimate"
                  value={`$${mockMetrics.costEstimate}M`}
                />
              </div>
            </div>

            <div className="mt-6 h-[300px]">
              <ImageComparisonSlider
                originalImage="https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg"
                greenImage="https://images.pexels.com/photos/1166644/pexels-photo-1166644.jpeg"
                dystopianImage="https://images.pexels.com/photos/2157802/pexels-photo-2157802.jpeg"
              />
            </div>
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
