import { useEffect } from 'react';

export default function Intro({ onFinish }: { onFinish: () => void }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 3000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black">
      <div className="text-center">
        <div className="flex justify-center gap-2 text-teal-300 font-extrabold text-6xl md:text-7xl tracking-wider">
          <span className="animate-urgo-u">U</span>
          <span className="animate-urgo-r">R</span>
          <span className="animate-urgo-g">G</span>
          <span className="animate-urgo-o">O</span>
        </div>

        <p className="mt-6 text-sm md:text-base tracking-[0.3em] text-teal-300/70 animate-urgo-subtitle">
          Engineering Governance Platform
        </p>
      </div>
    </div>
  );
}