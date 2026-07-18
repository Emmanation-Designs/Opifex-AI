import React from 'react';
import { Navigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { motion } from 'motion/react';

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const { user, isAuthLoading } = useStore();

  if (isAuthLoading) {
    return (
      <div className="fixed inset-0 bg-[#09090b] flex flex-col items-center justify-center z-50 selection:bg-indigo-500/10">
        <div className="relative flex flex-col items-center space-y-6 max-w-sm px-6">
          {/* Pulsing Core Brand Indicator */}
          <motion.div
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.8, 1, 0.8],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-16 h-16 rounded-2xl bg-indigo-600/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 font-black text-2xl shadow-xl shadow-indigo-600/15"
          >
            Ω
          </motion.div>

          {/* Slogan & Telemetry Status */}
          <div className="text-center space-y-1">
            <h3 className="font-display font-medium text-slate-100 text-lg tracking-tight uppercase">
              Initializing Workspace
            </h3>
            <p className="text-xs font-mono text-slate-500 tracking-wider">
              CONNECTING SECURE SANDBOX...
            </p>
          </div>

          {/* Minimal Elegant Spinner */}
          <div className="relative w-12 h-0.5 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              initial={{ left: "-100%" }}
              animate={{ left: "100%" }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent"
            />
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <>{children}</>;
}
