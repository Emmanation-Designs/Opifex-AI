import React, { useState } from 'react';
import { AuthService } from '../../services/authService';
import { isSupabaseConfigured } from '../../services/supabase';
import { useStore } from '../../store/useStore';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, Terminal, CheckCircle2, ChevronRight, X } from 'lucide-react';

interface GoogleLoginButtonProps {
  onSuccess?: () => void;
  onError?: (err: string) => void;
}

export default function GoogleLoginButton({ onSuccess, onError }: GoogleLoginButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showConfigModal, setShowConfigModal] = useState(false);
  const { login } = useStore();

  const handleOAuthLogin = async () => {
    setIsLoading(true);

    if (!isSupabaseConfigured) {
      // Supabase is not configured yet. Trigger the setup helper modal to assist the user.
      setIsLoading(false);
      setShowConfigModal(true);
      return;
    }

    try {
      // Construction of exact callback path using current origin
      const callbackUrl = `${window.location.origin}/auth/callback`;
      const { url, error } = await AuthService.signInWithGoogle(callbackUrl);

      if (error) {
        throw error;
      }

      if (url) {
        // Open the Google consent page in a clean popup to bypass cross-origin CSP restrictions in the AI Studio iframe
        const width = 500;
        const height = 650;
        const left = window.screen.width / 2 - width / 2;
        const top = window.screen.height / 2 - height / 2;

        const authWindow = window.open(
          url,
          'opifex_supabase_oauth',
          `width=${width},height=${height},top=${top},left=${left},scrollbars=yes,resizable=yes`
        );

        if (!authWindow) {
          throw new Error('Popup blocked by browser. Please enable popups to authenticate with Google.');
        }

        // Listener for the callback popup completing the flow
        const handleMessage = (event: MessageEvent) => {
          const origin = event.origin;
          if (!origin.endsWith('.run.app') && !origin.includes('localhost')) {
            return;
          }

          if (event.data?.type === 'OAUTH_AUTH_SUCCESS') {
            window.removeEventListener('message', handleMessage);
            setIsLoading(false);
            if (onSuccess) onSuccess();
          }
        };

        window.addEventListener('message', handleMessage);
      } else {
        throw new Error('Failed to retrieve authentication redirect URL.');
      }
    } catch (err: any) {
      setIsLoading(false);
      const errMsg = err.message || 'An error occurred during Google Sign In.';
      if (onError) onError(errMsg);
    }
  };

  const handleMockLogin = () => {
    setShowConfigModal(false);
    // Sign in using local simulated developer account so they can explore the UI without blockers
    login('developer@opifex.run', 'Lead Architect');
    if (onSuccess) onSuccess();
  };

  return (
    <div className="w-full">
      <button
        type="button"
        onClick={handleOAuthLogin}
        disabled={isLoading}
        className="relative w-full flex items-center justify-center gap-3 px-4 py-3 bg-[#18181b] hover:bg-[#202024] active:bg-[#121214] border border-[#27272a] hover:border-indigo-500/30 rounded-xl font-medium text-sm text-slate-100 hover:text-white transition-all cursor-pointer shadow-sm group select-none disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-slate-500 border-t-indigo-400 rounded-full animate-spin" />
        ) : (
          <svg className="w-5 h-5 shrink-0 transition-transform group-hover:scale-105" viewBox="0 0 24 24" width="24" height="24">
            <g transform="matrix(1, 0, 0, 1, 0, 0)">
              <path
                fill="#EA4335"
                d="M20.64 12.2c0-.7-.06-1.3-.18-1.9H12v3.6h4.9c-.2 1-.8 1.8-1.6 2.3v1.9h2.6c1.5-1.4 2.4-3.5 2.4-5.9z"
              />
              <path
                fill="#34A853"
                d="M12 21c2.4 0 4.5-.8 5.9-2.2l-2.6-1.9c-.7.5-1.7.8-3.3.8-2.5 0-4.6-1.7-5.4-4H4v2h2c1.5 3 4.6 5.3 6 5.3z"
              />
              <path
                fill="#FBBC05"
                d="M6.6 13.7c-.2-.5-.3-1.1-.3-1.7s.1-1.2.3-1.7V8.3H4c-.8 1.6-1.3 3.4-1.3 5.4s.5 3.8 1.3 5.4l2.6-2.1c-.2-.5-.3-1.1-.3-1.7z"
              />
              <path
                fill="#4285F4"
                d="M12 6.4c1.3 0 2.5.4 3.4 1.3l2.6-2.6C16.5 3.7 14.4 3 12 3 8.6 3 5.5 5.3 4 8.3l2.6 2c.8-2.3 2.9-3.9 5.4-3.9z"
              />
            </g>
          </svg>
        )}
        <span>{isLoading ? 'Authorizing with Google...' : 'Continue with Google'}</span>

        {/* Hover highlight line */}
        <div className="absolute inset-x-4 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </button>

      {/* Supabase Configuration Assistance Onboarding Modal */}
      <AnimatePresence>
        {showConfigModal && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[#09090b] border border-[#27272a] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl shadow-indigo-500/5 flex flex-col"
            >
              {/* Header */}
              <div className="p-5 border-b border-[#27272a] flex items-center justify-between bg-[#0c0c0e]">
                <div className="flex items-center gap-2.5 text-indigo-400">
                  <AlertCircle className="w-5 h-5" />
                  <h3 className="font-display font-semibold text-slate-100 text-sm tracking-wide uppercase">
                    Connect Your Database
                  </h3>
                </div>
                <button
                  onClick={() => setShowConfigModal(false)}
                  className="p-1 text-slate-500 hover:text-slate-300 rounded hover:bg-[#18181b]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Body */}
              <div className="p-6 space-y-5 overflow-y-auto max-h-[450px]">
                <p className="text-sm text-slate-400 leading-relaxed">
                  Real Google Authentication requires setting up a **Supabase Project**. Follow these fast steps to connect your database credentials:
                </p>

                {/* Steps */}
                <div className="space-y-4 font-sans text-xs">
                  <div className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-slate-900 border border-[#27272a] flex items-center justify-center font-bold text-slate-400 shrink-0">1</div>
                    <div className="space-y-1">
                      <p className="font-semibold text-slate-200">Create a Project</p>
                      <p className="text-slate-500">Go to <a href="https://supabase.com" target="_blank" rel="noreferrer" className="text-indigo-400 hover:underline">supabase.com</a>, create a project, and enable Google OAuth inside Authentication Settings.</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-slate-900 border border-[#27272a] flex items-center justify-center font-bold text-slate-400 shrink-0">2</div>
                    <div className="space-y-1.5">
                      <p className="font-semibold text-slate-200">Configure redirect URIs</p>
                      <p className="text-slate-500">Add the active AI Studio callback URLs to your Google Console Authorized Redirect URIs:</p>
                      <div className="bg-[#18181b] border border-[#27272a] rounded-lg p-2.5 space-y-1.5 font-mono select-all">
                        <p className="text-indigo-400 text-[10px] break-all">{window.location.origin}/auth/callback</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-5 h-5 rounded-full bg-slate-900 border border-[#27272a] flex items-center justify-center font-bold text-slate-400 shrink-0">3</div>
                    <div className="space-y-1">
                      <p className="font-semibold text-slate-200">Define Keys in Settings</p>
                      <p className="text-slate-500">Open the **Settings** menu inside AI Studio and register these keys:</p>
                      <div className="bg-[#0c0c0e] border border-[#27272a] rounded-lg p-2.5 font-mono text-slate-300 space-y-1">
                        <p><span className="text-emerald-500">VITE_SUPABASE_URL</span> = <span className="text-slate-500">your-project-url</span></p>
                        <p><span className="text-emerald-500">VITE_SUPABASE_ANON_KEY</span> = <span className="text-slate-500">your-anon-key</span></p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Local Sandbox Prompt */}
                <div className="bg-indigo-950/20 border border-indigo-900/40 rounded-xl p-4 flex gap-3.5">
                  <Terminal className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <h4 className="font-semibold text-indigo-300 text-xs uppercase tracking-wider">Developer Sandbox Enabled</h4>
                    <p className="text-[11px] text-indigo-400/80 leading-relaxed">
                      You can log in instantly with a fully functional mock sandbox session to preview and interact with all screens right now!
                    </p>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-[#27272a] flex items-center justify-end gap-3 bg-[#0c0c0e]">
                <button
                  type="button"
                  onClick={() => setShowConfigModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-slate-200"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleMockLogin}
                  className="px-4 py-2 text-xs bg-white text-black font-semibold rounded-lg hover:bg-slate-200 flex items-center gap-1.5 transition-colors"
                >
                  <span>Explore in Sandbox</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
