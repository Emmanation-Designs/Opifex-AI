import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, Terminal, HelpCircle, ShieldAlert } from 'lucide-react';
import { useStore } from '../store/useStore';
import { motion, AnimatePresence } from 'motion/react';
import GoogleLoginButton from '../components/auth/GoogleLoginButton';

export default function Auth() {
  const navigate = useNavigate();
  const { user } = useStore();
  const [error, setError] = useState<string | null>(null);

  // Redirection guard: If authenticated, redirect immediately back to the main workspace dashboard
  useEffect(() => {
    if (user) {
      navigate('/', { replace: true });
    }
  }, [user, navigate]);

  const handleLoginSuccess = () => {
    navigate('/', { replace: true });
  };

  const handleLoginError = (errMsg: string) => {
    setError(errMsg);
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#fafafa] flex items-center justify-center p-6 font-sans relative overflow-hidden selection:bg-indigo-500/10">
      {/* Dynamic Background Halos */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="max-w-md w-full relative z-10 space-y-6">
        {/* Brand Identity */}
        <div className="text-center space-y-3">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="w-12 h-12 rounded-xl bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white font-black text-2xl shadow-lg shadow-indigo-600/25 mx-auto"
          >
            Ω
          </motion.div>
          <div className="space-y-1">
            <h1 className="text-2xl font-display font-semibold tracking-tight text-white uppercase">
              Opifex Cloud Workspace
            </h1>
            <p className="text-xs text-slate-500 tracking-wide font-mono uppercase">
              SECURE ACCESS CONSOLE
            </p>
          </div>
        </div>

        {/* Auth Container */}
        <motion.div
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="bg-[#0c0c0e] border border-[#27272a] rounded-2xl shadow-2xl p-8 relative overflow-hidden"
        >
          {/* Subtle upper glow line */}
          <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent" />

          <div className="space-y-6">
            <div className="space-y-1">
              <h2 className="text-base font-semibold tracking-tight text-slate-100 font-display">
                Authenticate Identity
              </h2>
              <p className="text-xs text-slate-500">
                Authorized developer sign-on gateway. Access restricted to approved tenants.
              </p>
            </div>

            {/* Error Message Notification */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 text-xs flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                    <div className="space-y-0.5">
                      <p className="font-semibold">Authentication Error</p>
                      <p className="text-rose-400/80 leading-normal">{error}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Google Login Component */}
            <div className="space-y-3">
              <GoogleLoginButton onSuccess={handleLoginSuccess} onError={handleLoginError} />
            </div>

            {/* Security Notice & Information */}
            <div className="pt-6 border-t border-[#27272a] flex gap-3 select-none">
              <Terminal className="w-4 h-4 text-slate-600 shrink-0 mt-0.5" />
              <p className="text-[10px] text-slate-500 leading-normal font-mono">
                BY LOGGING IN, YOU AGREE TO EXECUTABLE POLICIES, CONTAINMENT PARAMETERS, AND ENCRYPTED DATABASE SEEDING RULES.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Footer info links */}
        <div className="flex justify-center items-center gap-1.5 text-slate-600 text-[10px] font-mono select-none">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Need authorization or invite keys? Contact systems administrator.</span>
        </div>
      </div>
    </div>
  );
}
