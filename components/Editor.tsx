
import React, { useState, useEffect, useRef } from 'react';
import { PROMPTS, MOODS, Mood } from '../types';

interface EditorProps {
  onCancel: () => void;
  onSave: (content: string, mood?: Mood) => void;
}

const Editor: React.FC<EditorProps> = ({ onCancel, onSave }) => {
  const [content, setContent] = useState('');
  const [activePrompt, setActivePrompt] = useState(0);
  const [selectedMood, setSelectedMood] = useState<Mood | undefined>();
  const textAreaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textAreaRef.current) {
      textAreaRef.current.focus();
    }
  }, []);

  const nextPrompt = () => {
    setActivePrompt((prev) => (prev + 1) % PROMPTS.length);
  };

  return (
    <div className="min-h-screen bg-[#fdfcf8] p-8 md:p-16 flex flex-col">
      <nav className="flex justify-between items-center mb-12 max-w-5xl mx-auto w-full">
        <button 
          onClick={onCancel}
          className="text-stone-400 hover:text-stone-600 transition-colors text-xs uppercase tracking-widest font-medium"
        >
          Discard
        </button>
        <div className="text-stone-300 serif italic text-sm hidden sm:block">Writing from the heart...</div>
        <button 
          onClick={() => content.trim() && onSave(content, selectedMood)}
          disabled={!content.trim()}
          className={`px-8 py-2 rounded-full transition-all duration-700 text-xs uppercase tracking-widest font-medium ${
            content.trim() 
              ? 'bg-stone-800 text-stone-50 hover:bg-stone-900 shadow-sm cursor-pointer' 
              : 'bg-stone-100 text-stone-300 cursor-not-allowed'
          }`}
        >
          Seal this letter
        </button>
      </nav>

      <div className="flex-1 flex flex-col max-w-2xl mx-auto w-full">
        <div className="mb-6 flex flex-wrap gap-2 justify-center items-center">
          <span className="text-[10px] uppercase tracking-tighter text-stone-300 mr-2">I am feeling:</span>
          {MOODS.map(mood => (
            <button
              key={mood}
              onClick={() => setSelectedMood(mood === selectedMood ? undefined : mood)}
              className={`text-[10px] uppercase tracking-widest px-3 py-1 rounded-full border transition-all duration-500 ${
                selectedMood === mood 
                ? 'border-stone-800 bg-stone-800 text-stone-50' 
                : 'border-stone-100 text-stone-400 hover:border-stone-200'
              }`}
            >
              {mood}
            </button>
          ))}
        </div>

        <textarea
          ref={textAreaRef}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="What do you want to say?"
          className="writing-area flex-1 w-full bg-transparent border-none outline-none resize-none text-xl md:text-2xl leading-relaxed serif text-stone-800 placeholder-stone-200 no-scrollbar"
        />

        <div className="mt-8 py-6 border-t border-stone-100 flex flex-col items-center text-center">
          <p className="text-stone-300 text-[10px] uppercase tracking-widest mb-4">A gentle nudge</p>
          <div className="min-h-[4rem] flex items-center justify-center">
             <button 
              onClick={nextPrompt}
              className="text-stone-500 hover:text-stone-800 transition-all duration-300 text-lg italic serif px-4 max-w-md leading-snug"
            >
              "{PROMPTS[activePrompt].text}"
            </button>
          </div>
          <button 
            onClick={nextPrompt}
            className="mt-4 text-[9px] uppercase tracking-[0.2em] text-stone-300 hover:text-stone-500"
          >
            Refresh Prompt
          </button>
        </div>
      </div>
    </div>
  );
};

export default Editor;
