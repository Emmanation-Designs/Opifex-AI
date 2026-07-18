import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  CheckCircle,
  AlertCircle,
  Eye,
  Github,
  Globe
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { motion, AnimatePresence } from 'motion/react';

export default function Auth() {
  const navigate = useNavigate();
  const { login, user } = useStore();
  
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!email.trim() || !password.trim()) {
      setError('Please provide email and password credentials.');
      setLoading(false);
      return;
    }

    if (isSignUp && !name.trim()) {
      setError('Please provide your full legal name.');
      setLoading(false);
      return;
    }

    // Simulate Auth validation & server token handshakes
    setTimeout(() => {
      const username = isSignUp ? name.trim() : email.split('@')[0];
      login(email.trim(), username);
      setLoading(false);
      navigate('/');
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 font-sans relative overflow-hidden selection:bg-indigo-500/10">
      {/* Background glow halos */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full relative z-10 space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-indigo-600/25 mx-auto">
            Ω
          </div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-800 dark:text-white uppercase mt-4">
            Opifex Platform
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sign in to access your secure container workspace environment.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-900 rounded-2xl shadow-xl p-6 relative overflow-hidden backdrop-blur-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={isSignUp ? 'signup' : 'signin'}
              initial={{ opacity: 0, x: isSignUp ? 10 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isSignUp ? -10 : 10 }}
              transition={{ duration: 0.18 }}
            >
              <h2 className="text-lg font-semibold tracking-tight text-slate-800 dark:text-white font-display mb-5">
                {isSignUp ? 'Register Core Profile' : 'Authenticate Identity'}
              </h2>

              {error && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-500 text-xs flex items-center gap-2 mb-4">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {isSignUp && (
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="architect@opifex.run"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                      Security Password
                    </label>
                    {!isSignUp && (
                      <span className="text-[10px] text-indigo-500 hover:underline cursor-pointer">
                        Forgot Key?
                      </span>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800/80 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 active:scale-[0.99] text-white text-xs font-semibold rounded-lg shadow-lg shadow-indigo-600/15 border border-indigo-500/20 transition-all flex items-center justify-center gap-1.5"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>{isSignUp ? 'Generate Core Profile' : 'Authenticate gateway'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </form>

              {/* Divider */}
              <div className="relative my-6 select-none">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200 dark:border-slate-800" />
                </div>
                <div className="relative flex justify-center text-[10px] uppercase font-mono">
                  <span className="bg-white dark:bg-slate-900 px-3 text-slate-500">Or single-sign-on</span>
                </div>
              </div>

              {/* SSO Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    login('github@opifex.run', 'GitHub Contributor');
                    navigate('/');
                  }}
                  className="flex items-center justify-center gap-2 py-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  <Github className="w-4 h-4" /> GitHub
                </button>
                <button
                  onClick={() => {
                    login('google@opifex.run', 'Google Developer');
                    navigate('/');
                  }}
                  className="flex items-center justify-center gap-2 py-2 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-900/60 transition-colors text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  <Globe className="w-4 h-4 text-emerald-500" /> Google SSO
                </button>
              </div>

              {/* Footer Toggle */}
              <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-6">
                {isSignUp ? 'Already registered?' : 'Need workspace access?'}{' '}
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline"
                >
                  {isSignUp ? 'Sign In' : 'Register Creator Profile'}
                </button>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
