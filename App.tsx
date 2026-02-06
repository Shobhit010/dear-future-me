
import React, { useState, useEffect, useCallback } from 'react';
import { AppState, Capsule, Mood } from './types';
import Hero from './components/Hero';
import Editor from './components/Editor';
import Sealer from './components/Sealer';
import WaitingRoom from './components/WaitingRoom';
import CapsuleViewer from './components/CapsuleViewer';

const App: React.FC = () => {
  const [view, setView] = useState<AppState>('HOME');
  const [capsules, setCapsules] = useState<Capsule[]>([]);
  const [activeCapsule, setActiveCapsule] = useState<Capsule | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('dfm_capsules');
    if (saved) {
      try {
        setCapsules(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse capsules", e);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('dfm_capsules', JSON.stringify(capsules));
  }, [capsules]);

  const transitionTo = useCallback((nextView: AppState) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setView(nextView);
      setIsTransitioning(false);
      window.scrollTo(0, 0);
    }, 800);
  }, []);

  const handleStartWriting = () => {
    transitionTo('WRITING');
  };

  const handleSealInitiation = (content: string, mood?: Mood) => {
    const newCapsule: Capsule = {
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now(),
      openDate: 0,
      content,
      mood,
      isSealed: false,
      isOpened: false
    };
    setActiveCapsule(newCapsule);
    transitionTo('SEALING');
  };

  const finalizeSealing = (openDate: number) => {
    if (!activeCapsule) return;
    
    const sealed: Capsule = {
      ...activeCapsule,
      openDate,
      isSealed: true
    };
    
    setCapsules(prev => [...prev, sealed]);
    setActiveCapsule(null);
    transitionTo('WAITING');
  };

  const openCapsule = (capsule: Capsule) => {
    setActiveCapsule(capsule);
    transitionTo('OPENING');
  };

  return (
    <div className={`min-h-screen transition-opacity duration-1000 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
      {view === 'HOME' && <Hero onStart={handleStartWriting} onVisitVault={() => transitionTo('WAITING')} />}
      
      {view === 'WRITING' && (
        <Editor 
          onCancel={() => transitionTo('HOME')} 
          onSave={handleSealInitiation} 
        />
      )}
      
      {view === 'SEALING' && activeCapsule && (
        <Sealer 
          capsule={activeCapsule}
          onFinalize={finalizeSealing} 
          onBack={() => transitionTo('WRITING')} 
        />
      )}
      
      {view === 'WAITING' && (
        <WaitingRoom 
          capsules={capsules} 
          onWriteNew={() => transitionTo('WRITING')} 
          onOpenCapsule={openCapsule}
          onBackHome={() => transitionTo('HOME')}
        />
      )}

      {view === 'OPENING' && activeCapsule && (
        <CapsuleViewer 
          capsule={activeCapsule} 
          onClose={() => {
            setActiveCapsule(null);
            transitionTo('WAITING');
          }} 
        />
      )}

      <footer className="fixed bottom-0 left-0 w-full p-8 text-center text-[10px] text-stone-300 font-light pointer-events-none tracking-widest uppercase">
        <p className="pointer-events-auto">Your memories belong to you.</p>
      </footer>
    </div>
  );
};

export default App;
