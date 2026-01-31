import { useState } from 'react';

interface ImageComparisonSliderProps {
  originalImage: string;
  greenImage: string;
  dystopianImage: string;
}

export default function ImageComparisonSlider({
  originalImage,
  greenImage,
  dystopianImage,
}: ImageComparisonSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [showDystopian, setShowDystopian] = useState(false);

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-400 uppercase tracking-wider font-mono">Visualizer</span>
        <div className="flex items-center gap-2">
          <span className="text-xs text-zinc-500">Future Mode</span>
          <button
            onClick={() => setShowDystopian(!showDystopian)}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
              showDystopian ? 'bg-red-500/30' : 'bg-emerald-500/30'
            }`}
          >
            <div
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full transition-transform duration-300 ${
                showDystopian
                  ? 'translate-x-6 bg-red-500'
                  : 'translate-x-0 bg-emerald-500'
              }`}
            />
          </button>
          <span className="text-xs text-zinc-500">{showDystopian ? 'Dystopian' : 'Green'}</span>
        </div>
      </div>

      <div
        className="relative w-full aspect-video rounded-lg overflow-hidden cursor-col-resize select-none"
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchMove={(e) => {
          if (!isDragging) return;
          const touch = e.touches[0];
          const rect = e.currentTarget.getBoundingClientRect();
          const x = touch.clientX - rect.left;
          const percentage = (x / rect.width) * 100;
          setSliderPosition(Math.max(0, Math.min(100, percentage)));
        }}
        onTouchStart={() => setIsDragging(true)}
        onTouchEnd={() => setIsDragging(false)}
      >
        <img
          src={originalImage}
          alt="Original"
          className="absolute inset-0 w-full h-full object-cover"
          draggable={false}
        />

        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
        >
          <img
            src={showDystopian ? dystopianImage : greenImage}
            alt={showDystopian ? 'Dystopian' : 'Green'}
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
        </div>

        <div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-xl flex items-center justify-center">
            <div className="flex gap-0.5">
              <div className="w-0.5 h-4 bg-zinc-800" />
              <div className="w-0.5 h-4 bg-zinc-800" />
            </div>
          </div>
        </div>

        <div className="absolute bottom-4 left-4 px-3 py-1.5 bg-zinc-950/80 backdrop-blur-sm rounded border border-zinc-700/50">
          <span className="text-xs text-zinc-300 font-mono">Original</span>
        </div>
        <div className="absolute bottom-4 right-4 px-3 py-1.5 bg-zinc-950/80 backdrop-blur-sm rounded border border-emerald-500/50">
          <span className="text-xs text-emerald-400 font-mono">
            {showDystopian ? 'Dystopian' : 'Green Intervention'}
          </span>
        </div>
      </div>
    </div>
  );
}
