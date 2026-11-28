import React, { useRef, useEffect } from 'react';
import { ArrowUp, Sparkles, Loader2 } from 'lucide-react';

export const ChatInput = ({ input, setInput, onSubmit, loading, placeholder }) => {
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [input]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (!loading && input.trim()) {
        onSubmit();
      }
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 sm:px-0">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!loading && input.trim()) onSubmit();
        }}
        className="relative flex items-end bg-white border border-[#E5E7EB] rounded-2xl shadow-sm focus-within:border-[#202123] focus-within:ring-1 focus-within:ring-[#202123] transition-all p-2"
      >
        <div className="pl-2 pb-2 text-[#737373]">
          <Sparkles className="w-4 h-4 text-[#16A36A]" />
        </div>

        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder || 'Ask DayPilot AI (e.g. Plan my day, explain quantum computing, test my memory)...'}
          rows={1}
          disabled={loading}
          className="flex-1 max-h-44 px-3 py-1.5 text-sm bg-transparent border-0 focus:ring-0 focus:outline-none resize-none text-[#202123] placeholder-[#737373]/70 leading-relaxed"
        />

        <button
          type="submit"
          disabled={loading || !input.trim()}
          className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all shrink-0 cursor-pointer ${
            input.trim() && !loading
              ? 'bg-[#202123] text-white hover:bg-[#343541]'
              : 'bg-[#E5E7EB] text-[#737373] cursor-not-allowed'
          }`}
          title="Send message"
          aria-label="Send message"
        >
          {loading ? (
            <Loader2 className="w-4 h-4 animate-spin text-[#202123]" />
          ) : (
            <ArrowUp className="w-4 h-4" />
          )}
        </button>
      </form>
      <p className="text-center text-[11px] text-[#737373] mt-2">
        Press <kbd className="px-1 py-0.5 rounded bg-gray-100 border border-gray-200 text-[10px]">Enter</kbd> to send, <kbd className="px-1 py-0.5 rounded bg-gray-100 border border-gray-200 text-[10px]">Shift + Enter</kbd> for new line
      </p>
    </div>
  );
};

export default ChatInput;
