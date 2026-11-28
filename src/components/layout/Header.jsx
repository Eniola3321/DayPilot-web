import React from 'react';
import { Menu, Sparkles } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/chat': 'DayPilot AI Assistant',
  '/overview': 'Overview',
  '/planner': 'Daily Planner',
  '/study': 'Study Assistant',
  '/business': 'Business Assistant',
  '/reminders': 'Smart Reminders',
  '/settings': 'Settings',
};

export const Header = ({ onOpenMobileMenu }) => {
  const location = useLocation();
  const currentTitle = pageTitles[location.pathname] || 'DayPilot AI';

  return (
    <header className="h-14 px-4 sm:px-6 bg-white border-b border-[#E5E7EB] flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileMenu}
          className="md:hidden p-1.5 rounded-lg text-[#737373] hover:text-[#202123] hover:bg-[#F0F0F0] transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          <h1 className="text-sm sm:text-base font-semibold text-[#202123]">
            {currentTitle}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#16A36A]/10 text-[#16A36A] text-xs font-medium">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Gemini Pro Powered</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
