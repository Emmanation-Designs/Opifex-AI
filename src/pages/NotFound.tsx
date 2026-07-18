import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Terminal, ArrowLeft, RefreshCw, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 font-mono selection:bg-rose-500/30">
      <div className="max-w-md w-full border border-amber-500/20 bg-amber-950/10 rounded-xl p-6 relative overflow-hidden backdrop-blur-md">
        {/* Glowing border outline */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500 to-yellow-500" />

        <div className="flex items-center gap-3 mb-5">
          <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg text-amber-500">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-bold tracking-wider text-amber-500 uppercase">SYS_ROUTER_ALERT</span>
            <h1 className="text-lg font-bold text-white font-display">Path lookup failure (404)</h1>
          </div>
        </div>

        {/* Console Box */}
        <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 mb-6 text-xs text-slate-400 space-y-2 leading-relaxed">
          <div className="flex justify-between border-b border-slate-800 pb-1.5 mb-2 text-[10px] text-slate-500 font-mono">
            <span>STDOUT / INTERCEPT_GATEWAY</span>
            <span className="text-rose-500">RESOLVE_ERROR</span>
          </div>
          <p className="font-semibold text-slate-300">
            $ curl -I https://opifex.run{window.location.hash.replace('#', '')}
          </p>
          <p className="text-rose-400">
            HTTP/1.1 404 NOT FOUND<br />
            Content-Type: text/plain<br />
            Server: opifex-ingress-nginx<br />
            Cache-Control: no-cache
          </p>
          <p className="text-slate-500 leading-normal mt-2 pt-2 border-t border-slate-800/40">
            The requested sub-path did not resolve to any active container mapping or static route configuration. Please check the route parameters.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => navigate('/')}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg text-xs font-semibold border border-slate-800 transition-all active:scale-98"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Return to Dashboard
          </button>
          <button
            onClick={() => window.location.reload()}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-lg shadow-indigo-600/15 border border-indigo-500/20 transition-all active:scale-98 font-sans"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Reload Gateway
          </button>
        </div>
      </div>
    </div>
  );
}
