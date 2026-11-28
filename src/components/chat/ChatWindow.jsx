import React, { useRef, useEffect } from 'react';
import ChatMessage from './ChatMessage';
import SuggestionPrompts from './SuggestionPrompts';
import { Loader2 } from 'lucide-react';

export const ChatWindow = ({ messages, loading, onSelectPrompt }) => {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto">
      {messages.length === 0 ? (
        <div className="h-full flex flex-col justify-center items-center py-10">
          <SuggestionPrompts onSelectPrompt={onSelectPrompt} />
        </div>
      ) : (
        <div className="divide-y divide-transparent">
          {messages.map((msg, index) => (
            <ChatMessage key={index} message={msg} />
          ))}

          {loading && (
            <div className="py-6 px-4 sm:px-6 bg-[#F7F7F8]/50 border-y border-[#E5E7EB]/40">
              <div className="max-w-3xl mx-auto flex items-center gap-3 text-xs text-[#737373]">
                <Loader2 className="w-4 h-4 animate-spin text-[#16A36A]" />
                <span className="font-medium animate-pulse">DayPilot AI is thinking...</span>
              </div>
            </div>
          )}

          <div ref={bottomRef} className="h-4" />
        </div>
      )}
    </div>
  );
};

export default ChatWindow;
