App.tsx

import { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import CommunityForum from './components/CommunityForum';
import Analysis from './components/Analysis';
import Settings from './components/Settings';
import Policy from './components/Policy';
import Intro from './components/Intro';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [activeView, setActiveView] = useState<
    'dashboard' | 'analysis' | 'community' | 'settings' | 'policy'
  >('dashboard');

  if (showIntro) {
    return <Intro onFinish={() => setShowIntro(false)} />;
  }

  return (
    <div className="min-h-screen bg-zinc-950">
      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      <div className="pl-20">
        {activeView === 'dashboard' && <Dashboard />}
        {activeView === 'analysis' && <Analysis />}
        {activeView === 'community' && <CommunityForum />}
        {activeView === 'settings' && <Settings />}
        {activeView === 'policy' && <Policy />}
      </div>
    </div>
  );
}

export default App;