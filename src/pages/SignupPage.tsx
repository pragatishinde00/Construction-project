import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Lock, Mail, User, CheckCircle2 } from 'lucide-react';
import { AuthLayout } from '../components/auth/AuthLayout';

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('Ananya Deshmukh');
  const [email, setEmail] = useState('ananya@architects.com');
  const [password, setPassword] = useState('••••••••••••');
  
  // Submission phase: 'idle' | 'generating' | 'ready'
  const [authPhase, setAuthPhase] = useState<'idle' | 'generating' | 'ready'>('idle');
  const [focusedField, setFocusedField] = useState<number>(-1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthPhase('generating');
    
    setTimeout(() => {
      setAuthPhase('ready');
      setTimeout(() => {
        navigate('/app');
      }, 500);
    }, 450);
  };

  const handleOAuth = (_provider?: string) => {
    setAuthPhase('generating');
    setTimeout(() => {
      setAuthPhase('ready');
      setTimeout(() => {
        navigate('/app');
      }, 500);
    }, 450);
  };

  return (
    <AuthLayout
      type="signup"
      badgeText="PROJECT SETUP"
      title={'CREATE YOUR\nCONSTRUCTION PLAN.'}
      subtitle="Set up your project and let NexBuild calculate the path forward."
      altLinkText="Already registered?"
      altLinkAction="Sign In"
      altLinkTo="/login"
      activeInputIndex={focusedField}
    >
      <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
        
        {/* FULL NAME FIELD */}
        <div>
          <label className="block text-xs font-mono font-bold text-[#10271D] dark:text-white uppercase tracking-wider mb-2">
            Full Name
          </label>
          <div className="relative group">
            <User className={`w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
              focusedField === 0 ? 'text-[#2D6A4F]' : 'text-[#3F5A4C]/60 dark:text-white/40'
            }`} />
            <input
              type="text"
              required
              value={name}
              onFocus={() => setFocusedField(0)}
              onBlur={() => setFocusedField(-1)}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ananya Deshmukh"
              className="w-full bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 rounded-2xl pl-11 pr-4 py-3.5 text-xs font-mono font-semibold text-[#10271D] dark:text-white placeholder-gray-400 focus:outline-none focus:border-[#2D6A4F] focus:ring-4 focus:ring-[#2D6A4F]/10 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* WORK EMAIL FIELD */}
        <div>
          <label className="block text-xs font-mono font-bold text-[#10271D] dark:text-white uppercase tracking-wider mb-2">
            Work Email Address
          </label>
          <div className="relative group">
            <Mail className={`w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
              focusedField === 1 ? 'text-[#2D6A4F]' : 'text-[#3F5A4C]/60 dark:text-white/40'
            }`} />
            <input
              type="email"
              required
              value={email}
              onFocus={() => setFocusedField(1)}
              onBlur={() => setFocusedField(-1)}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ananya@architects.com"
              className="w-full bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 rounded-2xl pl-11 pr-4 py-3.5 text-xs font-mono font-semibold text-[#10271D] dark:text-white placeholder-gray-400 focus:outline-none focus:border-[#2D6A4F] focus:ring-4 focus:ring-[#2D6A4F]/10 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* PASSWORD FIELD */}
        <div>
          <label className="block text-xs font-mono font-bold text-[#10271D] dark:text-white uppercase tracking-wider mb-2">
            Password
          </label>
          <div className="relative group">
            <Lock className={`w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${
              focusedField === 2 ? 'text-[#2D6A4F]' : 'text-[#3F5A4C]/60 dark:text-white/40'
            }`} />
            <input
              type="password"
              required
              value={password}
              onFocus={() => setFocusedField(2)}
              onBlur={() => setFocusedField(-1)}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full bg-white dark:bg-[#10271D] border border-[#10271D]/15 dark:border-white/15 rounded-2xl pl-11 pr-4 py-3.5 text-xs font-mono font-semibold text-[#10271D] dark:text-white placeholder-gray-400 focus:outline-none focus:border-[#2D6A4F] focus:ring-4 focus:ring-[#2D6A4F]/10 transition-all shadow-sm"
            />
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          disabled={authPhase !== 'idle'}
          className={`w-full py-4 rounded-full font-mono font-bold text-xs tracking-wider uppercase transition-all shadow-lg flex items-center justify-center gap-2 group mt-2 cursor-pointer ${
            authPhase === 'ready'
              ? 'bg-[#10271D] text-white'
              : 'bg-[#2E5A44] hover:bg-[#234735] text-white hover:scale-[1.02] active:scale-[0.99]'
          } disabled:opacity-90`}
        >
          {authPhase === 'generating' && (
            <span className="flex items-center gap-2">
              <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              <span>GENERATING WORKSPACE...</span>
            </span>
          )}

          {authPhase === 'ready' && (
            <span className="flex items-center gap-2 text-[#8BB69E]">
              <CheckCircle2 className="w-4 h-4 text-[#8BB69E]" />
              <span>PROJECT ENGINE READY</span>
            </span>
          )}

          {authPhase === 'idle' && (
            <>
              <span>CREATE ACCOUNT & LAUNCH</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>

        {/* OAUTH PROVIDERS DIVISION */}
        <div className="pt-3 border-t border-[#10271D]/10 dark:border-white/10">
          <div className="text-[10px] font-mono font-bold text-center text-[#3F5A4C] dark:text-white/60 uppercase tracking-widest mb-3">
            OR SIGN UP WITH
          </div>
          <div className="grid grid-cols-2 gap-3 font-mono text-xs">
            <button
              type="button"
              onClick={() => handleOAuth('Google')}
              className="py-3 rounded-2xl bg-white dark:bg-white/10 border border-[#10271D]/15 dark:border-white/15 text-[#10271D] dark:text-white font-bold hover:bg-[#FAFBF7] dark:hover:bg-white/20 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Google</span>
            </button>

            <button
              type="button"
              onClick={() => handleOAuth('GitHub')}
              className="py-3 rounded-2xl bg-white dark:bg-white/10 border border-[#10271D]/15 dark:border-white/15 text-[#10271D] dark:text-white font-bold hover:bg-[#FAFBF7] dark:hover:bg-white/20 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs"
            >
              <svg className="w-4 h-4 fill-current text-[#10271D] dark:text-white" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
              </svg>
              <span>GitHub</span>
            </button>
          </div>
        </div>

      </form>
    </AuthLayout>
  );
};

export default SignupPage;
