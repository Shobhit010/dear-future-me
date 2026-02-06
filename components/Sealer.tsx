
import React, { useState } from 'react';
import { Capsule } from '../types';

interface SealerProps {
  capsule: Capsule;
  onFinalize: (openDate: number) => void;
  onBack: () => void;
}

const Sealer: React.FC<SealerProps> = ({ capsule, onFinalize, onBack }) => {
  const [selectedOption, setSelectedOption] = useState<number | 'custom'>(1);
  const [customDate, setCustomDate] = useState('');
  const [isSealing, setIsSealing] = useState(false);

  const options = [
    { label: 'One Year', years: 1 },
    { label: 'Five Years', years: 5 },
    { label: 'Ten Years', years: 10 },
  ];

  const handleSeal = () => {
    setIsSealing(true);
    
    let openDate: number;
    if (selectedOption === 'custom') {
      openDate = new Date(customDate).getTime();
    } else {
      const date = new Date();
      date.setFullYear(date.getFullYear() + selectedOption);
      openDate = date.getTime();
    }

    setTimeout(() => {
      onFinalize(openDate);
    }, 3000);
  };

  if (isSealing) {
    return (
      <div className="fixed inset-0 bg-[#fdfcf8] z-50 flex flex-col items-center justify-center text-center p-8">
        <div className="relative mb-12">
          <div className="w-16 h-16 border border-stone-200 rounded-full flex items-center justify-center animate-spin duration-[4000ms]">
            <div className="w-2 h-2 bg-stone-800 rounded-full"></div>
          </div>
          <div className="absolute inset-0 flex items-center justify-center animate-pulse">
            <div className="w-12 h-12 border border-stone-100 rounded-full"></div>
          </div>
        </div>
        <h2 className="serif text-3xl text-stone-800 mb-4 italic font-light">Sealing your message...</h2>
        <p className="text-stone-400 text-[10px] tracking-[0.3em] uppercase max-w-xs leading-relaxed">
          Time is the only thing we cannot recreate.
        </p>
        <div className="mt-16 text-stone-300 italic serif text-lg">See you on the other side.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fdfcf8] p-8 md:p-16 flex flex-col items-center justify-center">
      <div className="max-w-md w-full space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-block px-3 py-1 bg-stone-100 rounded-full text-[10px] uppercase tracking-widest text-stone-500 mb-2">
            Final Step
          </div>
          <h2 className="serif text-4xl text-stone-800 font-light">When should you read this?</h2>
          {capsule.mood && (
            <p className="text-stone-400 text-sm italic serif">A {capsule.mood.toLowerCase()} message from today.</p>
          )}
        </div>

        <div className="space-y-3">
          {options.map((opt) => (
            <button
              key={opt.years}
              onClick={() => setSelectedOption(opt.years)}
              className={`p-6 rounded-2xl border transition-all duration-700 text-left w-full flex justify-between items-center group ${
                selectedOption === opt.years 
                ? 'border-stone-800 bg-white shadow-sm ring-1 ring-stone-800' 
                : 'border-stone-100 hover:border-stone-200 bg-white/50'
              }`}
            >
              <div>
                <span className="block text-stone-800 font-medium tracking-tight">{opt.label}</span>
                <span className="text-stone-400 text-xs italic serif">Unlocks in {new Date().getFullYear() + opt.years}</span>
              </div>
              <div className={`w-2 h-2 rounded-full transition-all duration-500 ${selectedOption === opt.years ? 'bg-stone-800 scale-125' : 'bg-stone-100'}`}></div>
            </button>
          ))}

          <button
            onClick={() => setSelectedOption('custom')}
            className={`p-6 rounded-2xl border transition-all duration-700 text-left w-full group ${
              selectedOption === 'custom' 
              ? 'border-stone-800 bg-white shadow-sm ring-1 ring-stone-800' 
              : 'border-stone-100 hover:border-stone-200 bg-white/50'
            }`}
          >
            <div className="flex justify-between items-center mb-4">
              <span className="block text-stone-800 font-medium tracking-tight">Custom Date</span>
              <div className={`w-2 h-2 rounded-full transition-all duration-500 ${selectedOption === 'custom' ? 'bg-stone-800 scale-125' : 'bg-stone-100'}`}></div>
            </div>
            {selectedOption === 'custom' && (
              <input 
                type="date"
                min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                className="w-full bg-transparent border-b border-stone-200 outline-none pb-1 text-sm text-stone-600 focus:border-stone-800 transition-colors serif italic"
              />
            )}
          </button>
        </div>

        <div className="pt-8 flex flex-col space-y-6">
          <button 
            onClick={handleSeal}
            disabled={selectedOption === 'custom' && !customDate}
            className={`w-full py-5 rounded-full text-xs uppercase tracking-[0.2em] font-medium transition-all duration-1000 ${
              selectedOption === 'custom' && !customDate
              ? 'bg-stone-50 text-stone-200 cursor-not-allowed'
              : 'bg-stone-800 text-stone-50 hover:bg-stone-900 hover:shadow-2xl active:scale-95'
            }`}
          >
            Lock into existence
          </button>
          <button 
            onClick={onBack}
            className="text-stone-400 text-[10px] uppercase tracking-widest font-medium hover:text-stone-600 transition-colors text-center"
          >
            Go back to editing
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sealer;
