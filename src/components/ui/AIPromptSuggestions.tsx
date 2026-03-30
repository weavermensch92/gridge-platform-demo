import { useState, useRef, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import clsx from 'clsx';

interface AIPromptSuggestionsProps {
  suggestions: string[];
  onSelect: (text: string) => void;
  className?: string;
}

/**
 * AIPromptSuggestions Component
 * Renders a horizontal list of prompt chips.
 * When a chip is clicked, it handles a character-by-character typing animation.
 */
export function AIPromptSuggestions({ suggestions, onSelect, className }: AIPromptSuggestionsProps) {
  const [isTyping, setIsTyping] = useState(false);
  const typingTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const handleSuggestionClick = (fullText: string) => {
    if (isTyping) {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    }

    setIsTyping(true);
    let currentText = '';
    let index = 0;

    // Fast typing simulation (approx 20-30ms per character)
    typingTimerRef.current = setInterval(() => {
      if (index < fullText.length) {
        currentText += fullText[index];
        onSelect(currentText);
        index++;
      } else {
        if (typingTimerRef.current) clearInterval(typingTimerRef.current);
        setIsTyping(false);
      }
    }, 25);
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (typingTimerRef.current) clearInterval(typingTimerRef.current);
    };
  }, []);

  return (
    <div className={clsx("mt-4 flex flex-nowrap overflow-x-auto items-center select-none animate-in fade-in slide-in-from-bottom-1 duration-700 scrollbar-hide pb-1", className)}>
      <div className="flex items-center gap-1.5 mr-3 py-1 px-2.5 rounded-lg bg-gridge-accent/10 border border-gridge-accent/20 sticky left-0 z-20 backdrop-blur-md shrink-0">
        <Sparkles size={11} className="text-gridge-accent animate-pulse" />
        <span className="text-[8px] font-black uppercase tracking-widest text-gridge-accent pt-0.5">AI</span>
      </div>
      
      <div className="flex gap-2.5 flex-nowrap">
        {suggestions.map((text, idx) => (
          <button
            key={idx}
            type="button"
            disabled={isTyping}
            onClick={() => handleSuggestionClick(text)}
            className={clsx(
              "group relative px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shrink-0",
              "bg-[var(--bg-panel)] border border-[var(--border-color)] text-[var(--text-secondary)]",
              "hover:border-gridge-accent/40 hover:text-gridge-accent hover:bg-gridge-accent/5 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)]",
              "active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            )}
          >
            {/* Subtle glow effect on hover */}
            <div className="absolute inset-0 rounded-xl bg-gridge-accent/0 group-hover:bg-gridge-accent/5 transition-colors" />
            <span className="relative z-10">+ {text}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
