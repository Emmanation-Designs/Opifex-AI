import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getSupabase } from '../services/supabase';
import { motion } from 'motion/react';

export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    const supabase = getSupabase();
    
    // Allow Supabase client to parse URL hashes and restore credentials automatically
    const timer = setTimeout(() => {
      try {
        if (window.opener) {
          // Send notification payload back to main workspace app
          window.opener.postMessage({ type: 'OAUTH_AUTH_SUCCESS' }, '*');
          window.close();
        } else {
          // If loaded standalone, navigate to workspace dashboard
          navigate('/', { replace: true });
        }
      } catch (err) {
        console.error('Callback handling failed:', err);
        navigate('/auth', { replace: true });
      }
    }, 1000); // 1-second debounce to guarantee Supabase finishes token storage in localStorage

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="fixed inset-0 bg-[#09090b] flex flex-col items-center justify-center z-50 selection:bg-indigo-500/10">
      <div className="relative flex flex-col items-center space-y-6 max-w-sm px-6">
        {/* Loading Spinner ring */}
        <div className="relative w-12 h-12 flex items-center justify-center">
          <div className="w-12 h-12 border-2 border-slate-800 border-t-indigo-500 rounded-full animate-spin" />
          <div className="absolute font-display font-black text-indigo-400 text-xs">Ω</div>
        </div>

        {/* Informational Copy */}
        <div className="text-center space-y-1">
          <h3 className="font-display font-medium text-slate-100 text-sm tracking-wide uppercase">
            Completing Handshake
          </h3>
          <p className="text-[10px] font-mono text-slate-500 tracking-wider">
            SYNCHRONIZING SECURE SECRETS...
          </p>
        </div>
      </div>
    </div>
  );
}
