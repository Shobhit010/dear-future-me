
import React from 'react';
import { Capsule } from '../types';

interface WaitingRoomProps {
  capsules: Capsule[];
  onWriteNew: () => void;
  onOpenCapsule: (capsule: Capsule) => void;
  onBackHome: () => void;
}

const WaitingRoom: React.FC<WaitingRoomProps> = ({ capsules, onWriteNew, onOpenCapsule, onBackHome }) => {
  const isAvailable = (capsule: Capsule) => Date.now() >= capsule.openDate;

  const sortedCapsules = [...capsules].sort((a, b) => {
    const aReady = isAvailable(a);
    const bReady = isAvailable(b);
    if (aReady && !bReady) return -1;
    if (!aReady && bReady) return 1;
    return a.openDate - b.openDate;
  });

  return (
    <div className="min-h-screen bg-[#fdfcf8] p-8 md:p-16 flex flex-col max-w-6xl mx-auto">
      <nav className="flex justify-between items-center mb-16">
        <button 
          onClick={onBackHome}
          className="text-stone-400 hover:text-stone-600 transition-colors text-xs uppercase tracking-widest font-medium"
        >
          &larr; Home
        </button>
        <div className="text-center">
          <h2 className="serif italic text-2xl text-stone-800">Your Archive</h2>
          <p className="text-[9px] uppercase tracking-[0.3em] text-stone-300 mt-1">Silence and memory</p>
        </div>
        <button 
          onClick={onWriteNew}
          className="px-6 py-2 border border-stone-200 rounded-full hover:bg-stone-800 hover:text-stone-50 hover:border-stone-800 transition-all text-[10px] uppercase tracking-widest font-medium text-stone-600"
        >
          Add to Vault
        </button>
      </nav>

      {capsules.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center py-32">
          <div className="w-px h-24 bg-gradient-to-b from-stone-50 to-stone-200 mb-8"></div>
          <p className="serif italic text-2xl text-stone-400 font-light">The vault is currently empty.</p>
          <p className="text-[10px] uppercase tracking-[0.4em] mt-6 text-stone-300">Leave a trace of who you are.</p>
          <button 
            onClick={onWriteNew}
            className="mt-12 text-stone-800 border-b border-stone-800 pb-1 text-xs uppercase tracking-widest hover:text-stone-500 hover:border-stone-500 transition-all"
          >
            Start your first letter
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-24">
          {sortedCapsules.map((capsule) => {
            const ready = isAvailable(capsule);
            const dateStr = new Date(capsule.openDate).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            });

            return (
              <div 
                key={capsule.id}
                onClick={() => ready && onOpenCapsule(capsule)}
                className={`group relative p-8 rounded-[2rem] border transition-all duration-1000 h-[320px] flex flex-col justify-between overflow-hidden ${
                  ready 
                  ? 'border-stone-800 bg-stone-800 text-stone-50 cursor-pointer hover:shadow-2xl hover:-translate-y-2' 
                  : 'border-stone-100 bg-white/60 text-stone-800'
                }`}
              >
                <div>
                  <div className="flex justify-between items-start mb-6">
                    <span className={`text-[9px] uppercase tracking-[0.2em] font-semibold px-2 py-0.5 rounded-full ${ready ? 'bg-stone-700 text-stone-300' : 'bg-stone-50 text-stone-400'}`}>
                      {ready ? 'Awakened' : 'Dormant'}
                    </span>
                    {capsule.mood && (
                      <span className={`serif italic text-xs ${ready ? 'text-stone-400' : 'text-stone-400'}`}>
                        Feeling {capsule.mood.toLowerCase()}
                      </span>
                    )}
                  </div>
                  <h3 className={`serif text-2xl font-light mb-1 ${ready ? 'text-stone-100' : 'text-stone-800'}`}>
                    To be read
                  </h3>
                  <p className={`text-sm italic serif opacity-60`}>
                    {dateStr}
                  </p>
                </div>

                <div className="space-y-4 relative z-10">
                   {ready ? (
                    <div className="flex items-center space-x-2">
                       <span className="text-[10px] uppercase tracking-widest font-bold">
                        Open now
                      </span>
                      <span className="group-hover:translate-x-1 transition-transform duration-500">&rarr;</span>
                    </div>
                  ) : (
                    <div className="space-y-3">
                       <div className="w-full bg-stone-100/50 h-0.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-stone-300 h-full rounded-full transition-all duration-1000" 
                          style={{ width: `${Math.max(2, Math.min(100, (Date.now() - capsule.createdAt) / (capsule.openDate - capsule.createdAt) * 100))}%` }}
                        ></div>
                      </div>
                      <p className="text-[9px] text-stone-400 uppercase tracking-widest">Growth in progress</p>
                    </div>
                  )}
                </div>

                {/* Background decorative element */}
                <div className={`absolute -right-8 -bottom-8 w-32 h-32 rounded-full blur-3xl opacity-10 transition-all duration-1000 group-hover:scale-150 ${ready ? 'bg-stone-400' : 'bg-stone-200'}`}></div>
                
                {!ready && (
                   <div className="absolute inset-0 bg-white/50 backdrop-blur-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col items-center justify-center p-8 text-center">
                      <div className="w-px h-8 bg-stone-300 mb-4"></div>
                      <p className="text-stone-500 text-xs serif italic mb-2">Patience is a virtue.</p>
                      <p className="text-stone-300 text-[9px] uppercase tracking-widest leading-relaxed">
                        This moment hasn't arrived yet.
                      </p>
                   </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default WaitingRoom;
