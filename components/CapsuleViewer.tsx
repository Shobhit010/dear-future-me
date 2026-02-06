
import React, { useEffect, useState } from 'react';
import { Capsule } from '../types';

interface CapsuleViewerProps {
  capsule: Capsule;
  onClose: () => void;
}

const CapsuleViewer: React.FC<CapsuleViewerProps> = ({ capsule, onClose }) => {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const lines = capsule.content.split('\n').filter(l => l.trim() !== '');

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < lines.length) {
        setVisibleLines(prev => [...prev, lines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 1200);

    return () => clearInterval(interval);
  }, [lines]);

  const createdDate = new Date(capsule.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="min-h-screen bg-[#fdfcf8] p-8 md:p-24 flex flex-col items-center">
      <div className="max-w-2xl w-full flex flex-col">
        <nav className="flex justify-between items-center mb-24">
          <button 
            onClick={onClose}
            className="text-stone-400 hover:text-stone-600 transition-colors text-xs uppercase tracking-widest font-medium"
          >
            Back to Vault
          </button>
          <div className="text-stone-300 serif italic text-sm">A voice from {createdDate}</div>
          <div className="w-16"></div> {/* Spacer */}
        </nav>

        <div className="flex-1 space-y-8">
          {visibleLines.length === 0 && (
             <div className="flex justify-center py-24">
                <div className="w-px h-12 bg-stone-100 animate-pulse"></div>
             </div>
          )}
          
          {visibleLines.map((line, idx) => (
            <p 
              key={idx}
              className="text-stone-800 text-xl md:text-2xl leading-relaxed serif animate-fade-in transition-opacity duration-1000"
              style={{ opacity: 1 }}
            >
              {line}
            </p>
          ))}

          {visibleLines.length === lines.length && (
            <div className="pt-24 pb-12 text-center animate-fade-in transition-all duration-1000 delay-1000">
               <div className="w-12 h-px bg-stone-200 mx-auto mb-8"></div>
               <p className="text-stone-400 serif italic text-lg mb-2">This is who you were.</p>
               <p className="text-stone-800 serif italic text-xl">This is who you are now.</p>
               
               <button 
                 onClick={onClose}
                 className="mt-16 px-8 py-3 rounded-full border border-stone-200 text-stone-500 hover:text-stone-800 hover:border-stone-800 transition-all text-xs uppercase tracking-widest font-medium"
               >
                 Close Letter
               </button>
            </div>
          )}
        </div>
      </div>
      
      <div className="fixed top-0 left-0 w-full h-1 bg-stone-100 z-50">
        <div 
          className="h-full bg-stone-800 transition-all duration-500 ease-linear" 
          style={{ width: `${(visibleLines.length / lines.length) * 100}%` }}
        ></div>
      </div>
    </div>
  );
};

export default CapsuleViewer;
