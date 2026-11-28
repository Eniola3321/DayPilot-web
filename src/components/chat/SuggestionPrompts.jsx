import React from 'react';
import { CalendarCheck2, HelpCircle, GraduationCap, Briefcase, Sparkles } from 'lucide-react';

export const suggestionPromptsList = [
  {
    category: 'Daily Planner',
    prompt: 'Generate an AI daily plan based on my active tasks',
    icon: CalendarCheck2,
    mode: 'plan',
  },
  {
    category: 'Study Assistant',
    prompt: 'Explain the difference between Machine Learning and Deep Learning',
    icon: GraduationCap,
    mode: 'explain',
  },
  {
    category: 'Study Assistant',
    prompt: 'Create 5 revision questions on Microservices Architecture',
    icon: HelpCircle,
    mode: 'questions',
  },
  {
    category: 'Business Assistant',
    prompt: 'Analyze my business transactions and give financial insights',
    icon: Briefcase,
    mode: 'business_insights',
  },
];

export const SuggestionPrompts = ({ onSelectPrompt }) => {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16A36A]/10 text-[#16A36A] text-xs font-medium mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Intelligent Productivity Hub</span>
        </div>
        <h2 className="text-lg font-semibold text-[#202123]">How can DayPilot help you today?</h2>
        <p className="text-xs text-[#737373] mt-1">
          Pick a quick action below or ask any question to get started.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {suggestionPromptsList.map((item, idx) => {
          const Icon = item.icon;
          return (
            <button
              key={idx}
              onClick={() => onSelectPrompt(item)}
              className="flex items-start gap-3 p-3.5 rounded-xl border border-[#E5E7EB] bg-white hover:bg-[#F7F7F8] hover:border-[#D1D5DB] transition-all text-left shadow-2xs group cursor-pointer"
            >
              <div className="p-2 rounded-lg bg-[#F7F7F8] group-hover:bg-white group-hover:shadow-xs transition-colors shrink-0 text-[#202123]">
                <Icon className="w-4 h-4 text-[#16A36A]" />
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#737373] mb-0.5">
                  {item.category}
                </span>
                <span className="text-xs font-medium text-[#202123] line-clamp-2 leading-relaxed">
                  {item.prompt}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SuggestionPrompts;
