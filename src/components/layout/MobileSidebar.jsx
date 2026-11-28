import React from 'react';
import { X, Sparkles, LogOut } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { navigationItems } from './Sidebar';
import { useAuth } from '../../hooks/useAuth';

export const MobileSidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleLogout = async () => {
    onClose();
    await logout();
    navigate('/login');
  };

  return (
    <div className="fixed inset-0 z-50 md:hidden flex">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-2xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <div className="relative w-72 max-w-[80vw] bg-[#F7F7F8] h-full flex flex-col border-r border-[#E5E7EB] shadow-2xl z-10">
        {/* Drawer Header */}
        <div className="h-14 px-4 flex items-center justify-between border-b border-[#E5E7EB]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#202123] text-white flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#16A36A]" />
            </div>
            <div>
              <span className="font-semibold text-sm text-[#202123]">DayPilot AI</span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#737373] hover:bg-[#E5E7EB] transition-colors"
            aria-label="Close menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E5E7EB] text-[#202123]'
                      : 'text-[#737373] hover:text-[#202123] hover:bg-[#F0F0F0]'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1">{item.name}</span>
                {item.badge && (
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#16A36A]/10 text-[#16A36A]">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* User Profile & Logout */}
        <div className="p-3 border-t border-[#E5E7EB]">
          <div className="flex items-center gap-3 p-2 bg-white rounded-lg border border-[#E5E7EB]">
            {user?.profilePicture ? (
              <img
                src={user.profilePicture}
                alt={user.name || 'User'}
                className="w-9 h-9 rounded-full object-cover shrink-0"
              />
            ) : (
              <div className="w-9 h-9 rounded-full bg-[#202123] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-[#202123] truncate">{user?.name || 'User'}</p>
              <p className="text-[11px] text-[#737373] truncate">{user?.email || ''}</p>
            </div>
            <button
              onClick={handleLogout}
              className="p-1.5 text-[#737373] hover:text-red-600 transition-colors"
              title="Logout"
              aria-label="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileSidebar;
