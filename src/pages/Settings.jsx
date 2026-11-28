import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { LogOut, User, Mail, Globe, Sparkles, ShieldCheck, CheckCircle2 } from 'lucide-react';
import Button from '../components/common/Button';

export const Settings = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="pb-4 border-b border-[#E5E7EB]">
        <h1 className="text-2xl font-bold text-[#202123] tracking-tight">Settings</h1>
        <p className="text-sm text-[#737373] mt-0.5">
          View your profile details, connected accounts, and system configuration.
        </p>
      </div>

      {/* Profile & Google Account Card */}
      <div className="p-6 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[#737373]">
            Profile & Authentication
          </h2>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#16A36A]">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Active Session
          </span>
        </div>

        <div className="flex items-center gap-4">
          {user?.profilePicture ? (
            <img
              src={user.profilePicture}
              alt={user.name || 'User'}
              className="w-16 h-16 rounded-full object-cover border border-[#E5E7EB]"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-[#202123] text-white text-xl font-bold flex items-center justify-center">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
          )}

          <div>
            <h3 className="text-base font-semibold text-[#202123]">{user?.name || 'Anonymous User'}</h3>
            <p className="text-xs text-[#737373] mt-0.5">{user?.email || 'No email attached'}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F7F7F8] border border-[#E5E7EB] text-[#202123]">
                Google OAuth 2.0
              </span>
              {user?.googleId && (
                <span className="text-[10px] text-[#737373]">ID: {user.googleId.slice(0, 10)}...</span>
              )}
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="pt-4 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-3 bg-[#F7F7F8] rounded-lg">
            <span className="text-[#737373] block mb-1">Timezone Preference</span>
            <span className="font-semibold text-[#202123]">
              {user?.preferences?.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'}
            </span>
          </div>

          <div className="p-3 bg-[#F7F7F8] rounded-lg">
            <span className="text-[#737373] block mb-1">Daily Focus Goal</span>
            <span className="font-semibold text-[#202123]">
              {user?.preferences?.dailyGoal || 'Consistent Daily Execution'}
            </span>
          </div>
        </div>
      </div>

      {/* System & Architecture Info */}
      <div className="p-6 bg-white rounded-xl border border-[#E5E7EB] shadow-2xs space-y-4">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[#737373]">
          System & Engine Information
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-3 bg-[#F7F7F8] rounded-lg">
            <span className="text-[#737373] block mb-1">AI Engine</span>
            <span className="font-semibold text-[#202123]">Google Gemini Pro</span>
          </div>

          <div className="p-3 bg-[#F7F7F8] rounded-lg">
            <span className="text-[#737373] block mb-1">Backend API Version</span>
            <span className="font-semibold text-[#202123]">v1.0 (Express.js / MongoDB)</span>
          </div>

          <div className="p-3 bg-[#F7F7F8] rounded-lg">
            <span className="text-[#737373] block mb-1">Frontend Client</span>
            <span className="font-semibold text-[#202123]">React 19 / Vite / Tailwind</span>
          </div>
        </div>
      </div>

      {/* Sign Out Card */}
      <div className="p-6 bg-white rounded-xl border border-red-200 shadow-2xs flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-sm font-semibold text-red-700">Account Logout</h3>
          <p className="text-xs text-[#737373] mt-0.5">
            End your authenticated session on this browser device.
          </p>
        </div>

        <Button onClick={handleLogout} variant="danger" icon={LogOut}>
          Sign Out of DayPilot AI
        </Button>
      </div>
    </div>
  );
};

export default Settings;
