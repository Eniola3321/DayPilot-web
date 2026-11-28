import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Sparkles, ArrowRight, ShieldCheck, Zap, BrainCircuit, Calendar } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import Loader from '../components/common/Loader';

export const Login = () => {
  const { isAuthenticated, loading, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/chat';

  useEffect(() => {
    if (isAuthenticated && !loading) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, loading, navigate, from]);

  if (loading) {
    return <Loader fullScreen message="Checking authentication..." />;
  }

  return (
    <div className="min-h-screen bg-[#F7F7F8] flex flex-col justify-center items-center p-4 selection:bg-[#16A36A]/20">
      {/* Container */}
      <div className="w-full max-w-md bg-white border border-[#E5E7EB] rounded-2xl p-8 sm:p-10 shadow-sm text-center">
        {/* Brand Icon */}
        <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-[#202123] text-white flex items-center justify-center shadow-md">
          <Sparkles className="w-7 h-7 text-[#16A36A]" />
        </div>

        {/* Title & Tagline */}
        <h1 className="text-2xl font-bold text-[#202123] tracking-tight mb-2">
          Welcome to DayPilot AI
        </h1>
        <p className="text-sm text-[#737373] mb-8 leading-relaxed">
          Your personal productivity companion powered by Gemini AI. Organize daily tasks, master your studies, and manage small business workflows seamlessly.
        </p>

        {/* Google OAuth Button */}
        <button
          onClick={loginWithGoogle}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-white border border-[#E5E7EB] rounded-xl text-sm font-semibold text-[#202123] hover:bg-[#F7F7F8] hover:border-[#D1D5DB] transition-all shadow-xs active:scale-[0.99] cursor-pointer"
        >
          {/* Google Color G SVG */}
          <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continue with Google</span>
          <ArrowRight className="w-4 h-4 text-[#737373] ml-auto" />
        </button>

        {/* Feature Highlights */}
        <div className="mt-8 pt-6 border-t border-[#E5E7EB] grid grid-cols-2 gap-3 text-left">
          <div className="flex items-center gap-2 text-xs text-[#737373]">
            <Calendar className="w-4 h-4 text-[#16A36A] shrink-0" />
            <span>AI Daily Planner</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#737373]">
            <BrainCircuit className="w-4 h-4 text-[#16A36A] shrink-0" />
            <span>Study Tutor</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#737373]">
            <Zap className="w-4 h-4 text-[#16A36A] shrink-0" />
            <span>Business Insights</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#737373]">
            <ShieldCheck className="w-4 h-4 text-[#16A36A] shrink-0" />
            <span>Secure & Private</span>
          </div>
        </div>

        {/* Terms and Privacy Policy */}
        <div className="mt-8 text-xs text-[#737373]">
          By continuing, you agree to DayPilot AI's{' '}
          <a href="#" className="underline hover:text-[#202123]">Terms of Service</a>
          {' '}and{' '}
          <a href="#" className="underline hover:text-[#202123]">Privacy Policy</a>.
        </div>
      </div>

      <div className="mt-6 text-center text-xs text-[#737373]">
        DayPilot AI • Production v1.0
      </div>
    </div>
  );
};

export default Login;
