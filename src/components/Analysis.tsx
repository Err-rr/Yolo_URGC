import { useState } from 'react';
import ImageComparisonSlider from './ImageComparisonSlider';

export default function Analysis() {
  // Hardcoded images for demonstration
  const beforeImage = '/data_img/connaught-place-market-delhi-shopping-guid.jpeg';
  const afterImage = '/data_img/Gemini_Generated_Image_xpx81dxpx81dxpx8.png';

  const [key, setKey] = useState(0);

  const handleReset = () => {
    setKey(prev => prev + 1);
  };

 return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-0 h-full w-[40%] bg-[radial-gradient(circle_at_left,rgba(0,180,200,0.12),transparent_60%)]" />
        <div className="absolute right-0 bottom-0 h-full w-[40%] bg-[radial-gradient(circle_at_right,rgba(34,197,94,0.10),transparent_60%)]" />
      </div>

      <div className="relative z-10 min-h-screen p-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-white mb-2">
            Green Corridor Visualization
          </h1>
          <p className="text-gray-400 text-lg">
            Connaught Place transformation - Before & After
          </p>
        </div>

        {/* Before/After Slider - Always Visible */}
        {beforeImage && afterImage && (
          <div className="max-w-6xl mx-auto space-y-6">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-800">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">
                  Impact Visualization
                </h2>
                <button
                  onClick={handleReset}
                  className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg transition-colors flex items-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                  Reload Comparison
                </button>
              </div>

              {/* Image Comparison Slider */}
              <ImageComparisonSlider
                key={key}
                originalImage={beforeImage}
                greenImage={afterImage}
                dystopianImage={beforeImage}
              />

              {/* Simplified Impact Info */}
              <div className="mt-6 bg-gray-800/50 rounded-lg p-6 border border-gray-700">
                <h3 className="text-xl font-bold text-white mb-4">Transformation Highlights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-300">
                  <div className="flex items-start gap-3">
                    <span className="text-green-400 text-xl">🌳</span>
                    <div>
                      <p className="font-semibold text-white">Dense Tree Canopy</p>
                      <p className="text-sm text-gray-400">Added shade trees and vegetation</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-blue-400 text-xl">🌿</span>
                    <div>
                      <p className="font-semibold text-white">Green Infrastructure</p>
                      <p className="text-sm text-gray-400">Bioswales and landscaping</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-yellow-400 text-xl">🚶</span>
                    <div>
                      <p className="font-semibold text-white">Pedestrian Friendly</p>
                      <p className="text-sm text-gray-400">Enhanced walkways and paths</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-purple-400 text-xl">💨</span>
                    <div>
                      <p className="font-semibold text-white">Improved Air Quality</p>
                      <p className="text-sm text-gray-400">Natural air filtration</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
