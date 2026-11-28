import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  MessageSquarePlus,
  LayoutDashboard,
  CalendarCheck2,
  GraduationCap,
  Briefcase,
  Bell,
  Settings as SettingsIcon,
  LogOut,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export const navigationItems = [
  { name: 'AI Chat', path: '/chat', icon: MessageSquarePlus, badge: 'AI' },
  { name: 'Overview', path: '/overview', icon: LayoutDashboard },
  { name: 'Daily Planner', path: '/planner', icon: CalendarCheck2 },
  { name: 'Study Assistant', path: '/study', icon: GraduationCap },
  { name: 'Business Assistant', path: '/business', icon: Briefcase },
  { name: 'Reminders', path: '/reminders', icon: Bell },
  { name: 'Settings', path: '/settings', icon: SettingsIcon },
];

export const Sidebar = ({ isCollapsed, setIsCollapsed, onItemClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const handleNewChat = () => {
    if (onItemClick) onItemClick();
    navigate('/chat?new=true');
  };

  return (
    <aside
      className={`h-screen bg-[#F7F7F8] border-r border-[#E5E7EB] flex flex-col transition-all duration-200 select-none ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="h-14 px-3 flex items-center justify-between border-b border-[#E5E7EB]/80">
        <div
          onClick={() => navigate('/chat')}
          className="flex items-center gap-2.5 px-2 cursor-pointer overflow-hidden"
        >
          <div className="w-8 h-8 rounded-lg bg-[#202123] text-white flex items-center justify-center shrink-0 shadow-xs">
            <Sparkles className="w-4 h-4 text-[#16A36A]" />
          </div>
          {!isCollapsed && (
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-[#202123]">DayPilot AI</span>
              <span className="text-[10px] text-[#737373] tracking-wide uppercase font-medium">Assistant</span>
            </div>
          )}
        </div>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden md:flex p-1.5 rounded-md text-[#737373] hover:text-[#202123] hover:bg-[#E5E7EB]/60 transition-colors"
          title={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Action: New Chat Button */}
      <div className="p-3">
        <button
          onClick={handleNewChat}
          className={`w-full flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-lg transition-colors border border-[#E5E7EB] bg-white text-[#202123] hover:bg-[#F0F0F0] shadow-2xs ${
            isCollapsed ? 'justify-center px-0' : 'justify-start'
          }`}
          title="New Chat"
        >
          <MessageSquarePlus className="w-4 h-4 text-[#16A36A] shrink-0" />
          {!isCollapsed && <span>New Chat</span>}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onItemClick}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-[#E5E7EB] text-[#202123] font-medium'
                    : 'text-[#737373] hover:text-[#202123] hover:bg-[#F0F0F0]'
                } ${isCollapsed ? 'justify-center px-0' : ''}`
              }
              title={isCollapsed ? item.name : undefined}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {!isCollapsed && (
                <span className="flex-1 truncate">{item.name}</span>
              )}
              {!isCollapsed && item.badge && (
                <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#16A36A]/10 text-[#16A36A]">
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* User Profile & Logout Bottom Section */}
      <div className="p-3 border-t border-[#E5E7EB]">
        <div
          className={`flex items-center gap-2 p-2 rounded-lg hover:bg-[#F0F0F0] transition-colors ${
            isCollapsed ? 'justify-center p-1' : ''
          }`}
        >
          {user?.profilePicture ? (
            <img
              src={user.profilePicture}
              alt={user.name || 'User'}
              className="w-8 h-8 rounded-full object-cover shrink-0 border border-[#E5E7EB]"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-[#202123] text-white text-xs font-semibold flex items-center justify-center shrink-0">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
          )}

          {!isCollapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-[#202123] truncate">{user?.name || 'User'}</p>
              <p className="text-[11px] text-[#737373] truncate">{user?.email || ''}</p>
            </div>
          )}

          {!isCollapsed && (
            <button
              onClick={handleLogout}
              className="p-1.5 text-[#737373] hover:text-red-600 rounded-md hover:bg-white transition-colors"
              title="Log out"
              aria-label="Log out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
