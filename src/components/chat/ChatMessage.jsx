import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Sparkles, User, Copy, Check, Calendar, ArrowRight, BookOpen, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const ChatMessage = ({ message, onActionClick }) => {
  const isAi = message.sender === 'ai';
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleCopy = () => {
    navigator.clipboard.writeText(message.text || '');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`py-6 px-4 sm:px-6 transition-colors ${
        isAi ? 'bg-[#F7F7F8]/50 border-y border-[#E5E7EB]/40' : 'bg-white'
      }`}
    >
      <div className="max-w-3xl mx-auto flex gap-4">
        {/* Avatar */}
        <div
          className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-xs font-medium shadow-2xs ${
            isAi
              ? 'bg-[#202123] text-[#16A36A]'
              : 'bg-[#E5E7EB] text-[#202123]'
          }`}
        >
          {isAi ? <Sparkles className="w-4 h-4 text-[#16A36A]" /> : <User className="w-4 h-4" />}
        </div>

        {/* Message Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-[#202123]">
              {isAi ? 'DayPilot AI' : 'You'}
            </span>
            {isAi && (
              <button
                onClick={handleCopy}
                className="p-1 rounded text-[#737373] hover:text-[#202123] hover:bg-white transition-colors"
                title="Copy message"
                aria-label="Copy message"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#16A36A]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>

          <div className="prose prose-sm max-w-none text-[#202123] text-sm leading-relaxed break-words">
            {isAi ? (
              <ReactMarkdown
                components={{
                  h1: ({ ...props }) => <h1 className="text-lg font-bold mt-4 mb-2 text-[#202123]" {...props} />,
                  h2: ({ ...props }) => <h2 className="text-base font-semibold mt-3 mb-1.5 text-[#202123]" {...props} />,
                  h3: ({ ...props }) => <h3 className="text-sm font-semibold mt-2.5 mb-1 text-[#202123]" {...props} />,
                  ul: ({ ...props }) => <ul className="list-disc pl-5 my-2 space-y-1 text-[#202123]" {...props} />,
                  ol: ({ ...props }) => <ol className="list-decimal pl-5 my-2 space-y-1 text-[#202123]" {...props} />,
                  li: ({ ...props }) => <li className="text-sm" {...props} />,
                  p: ({ ...props }) => <p className="mb-2.5 last:mb-0 leading-relaxed" {...props} />,
                  strong: ({ ...props }) => <strong className="font-semibold text-[#202123]" {...props} />,
                  code: ({ inline, ...props }) =>
                    inline ? (
                      <code className="bg-[#E5E7EB]/70 text-[#202123] px-1.5 py-0.5 rounded text-xs font-mono" {...props} />
                    ) : (
                      <pre className="bg-[#202123] text-gray-100 p-3 rounded-lg overflow-x-auto text-xs font-mono my-2">
                        <code {...props} />
                      </pre>
                    ),
                }}
              >
                {message.text}
              </ReactMarkdown>
            ) : (
              <p className="whitespace-pre-wrap">{message.text}</p>
            )}
          </div>

          {/* Contextual Action Shortcut if available */}
          {message.action && (
            <div className="mt-3 pt-3 border-t border-[#E5E7EB]/60 flex flex-wrap gap-2">
              {message.action.type === 'plan' && (
                <button
                  onClick={() => navigate('/planner')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-white border border-[#E5E7EB] hover:bg-[#F0F0F0] text-[#202123] transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span>View in Daily Planner</span>
                  <ArrowRight className="w-3 h-3 text-[#737373]" />
                </button>
              )}
              {message.action.type === 'study' && (
                <button
                  onClick={() => navigate('/study')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-white border border-[#E5E7EB] hover:bg-[#F0F0F0] text-[#202123] transition-colors"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span>Open Study Assistant</span>
                  <ArrowRight className="w-3 h-3 text-[#737373]" />
                </button>
              )}
              {message.action.type === 'business' && (
                <button
                  onClick={() => navigate('/business')}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-white border border-[#E5E7EB] hover:bg-[#F0F0F0] text-[#202123] transition-colors"
                >
                  <Briefcase className="w-3.5 h-3.5 text-[#16A36A]" />
                  <span>Open Business Assistant</span>
                  <ArrowRight className="w-3 h-3 text-[#737373]" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
