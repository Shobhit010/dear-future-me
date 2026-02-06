
import React, { useEffect, useState } from 'react';

interface HeroProps {
  onStart: () => void;
  onVisitVault: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStart, onVisitVault }) => {
  const [showButtons, setShowButtons] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButtons(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 text-center max-w-4xl mx-auto">
      <div className="space-y-6">
        <h1 className="text-stone-800 text-4xl md:text-6xl lg:text-7xl font-light serif tracking-tight animate-fade-in transition-all duration-1000 delay-300">
          Leave something for the person you’ll become.
        </h1>
        <p className="text-stone-500 text-lg md:text-xl font-light transition-all duration-1000 delay-700 opacity-80 italic serif">
          You won’t be the same — and that’s the point.
        </p>
      </div>

      <div className={`mt-24 flex flex-col items-center space-y-6 transition-all duration-1000 transform ${showButtons ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        <button 
          onClick={onStart}
          className="group relative px-12 py-4 bg-stone-800 text-stone-50 rounded-full transition-all duration-500 hover:bg-stone-700 hover:shadow-xl active:scale-95"
        >
          <span className="relative z-10 tracking-widest text-xs uppercase font-medium">Begin your letter</span>
        </button>
        
        <button 
          onClick={onVisitVault}
          className="text-stone-400 text-xs tracking-widest uppercase font-medium hover:text-stone-600 transition-colors duration-300"
        >
          View Sealed Vault
        </button>
      </div>
      
      <div className="absolute top-12 left-1/2 -translate-x-1/2 opacity-20 serif text-sm tracking-[0.4em] uppercase">
        Dear Future Me
      </div>
    </div>
  );
};

export default Hero;
