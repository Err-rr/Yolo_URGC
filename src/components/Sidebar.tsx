import { useEffect, useState } from 'react';
import { Map, BarChart3, Users, FileText, Settings } from 'lucide-react';

interface SidebarProps {
  activeView: 'dashboard' | 'analysis' | 'community';
  onViewChange: (view: 'dashboard' | 'analysis' | 'community') => void;
}

export default function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const [prevView, setPrevView] = useState<typeof activeView | null>(null);

  useEffect(() => {
    if (activeView !== prevView) {
      setPrevView(activeView);
    }
  }, [activeView]);

  const menuItems = [
    { id: 'dashboard', icon: Map, enabled: true },
    { id: 'analysis', icon: BarChart3, enabled: true },
    { id: 'community', icon: Users, enabled: true },
    { id: 'policy', icon: FileText, enabled: true },
    { id: 'settings', icon: Settings, enabled: true },
  ] as const;

  return (
    <aside className="fixed left-0 top-0 z-50 flex h-full w-20 flex-col items-center border-r border-white/10 bg-black/80 backdrop-blur-xl py-6">
      <div className="mb-12 select-none">
        <span className="text-2xl font-bold bg-gradient-to-br from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
          URGO
        </span>
      </div>

      <nav className="flex flex-1 flex-col gap-6">
        {menuItems.map((item) => {
          const isActive = activeView === item.id;
          const shouldBlink = prevView === item.id && !isActive;

          return (
            <button
              key={item.id}
              disabled={!item.enabled}
              onClick={() => {
                if (item.enabled) {
                  setPrevView(activeView);
                  onViewChange(item.id as any);
                }
              }}
              className={`relative flex h-12 w-12 items-center justify-center rounded-xl
                transition-colors duration-300 ease-in-out
                ${
                  isActive
                    ? 'bg-teal-400/10 text-teal-300'
                    : item.enabled
                    ? 'text-white/50'
                    : 'cursor-not-allowed text-white/20'
                }
                ${shouldBlink ? 'animate-blinkOutline' : ''}
              `}
            >
              <item.icon size={20} />

              {isActive && (
                <span className="absolute -right-1 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-full bg-teal-400" />
              )}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
