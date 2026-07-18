import React, { Component, ErrorInfo, ReactNode } from 'react';
import { AlertOctagon, RefreshCw, ChevronRight } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

export class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
    errorInfo: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error, errorInfo: null };
  }

  public override componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    this.setState({ error, errorInfo });
    console.error('Uncaught Opifex error:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null, errorInfo: null });
    window.location.href = '#/';
    window.location.reload();
  };

  public override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 font-mono selection:bg-rose-500/30">
          <div className="max-w-2xl w-full border border-rose-500/20 bg-rose-950/10 rounded-xl p-8 relative overflow-hidden backdrop-blur-md">
            {/* Top Red Bar Accent */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-rose-500 to-orange-500" />
            
            <div className="flex items-start gap-4 mb-6">
              <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-400">
                <AlertOctagon className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest text-rose-400">FATAL RUNTIME EXCEPTION</span>
                <h1 className="text-2xl font-bold tracking-tight text-white font-display mt-1">Opifex System Crash</h1>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 rounded-lg p-5 mb-6 text-sm leading-relaxed text-slate-300 relative">
              <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2 text-xs text-slate-500">
                <span>STDOUT / RUNTIME_ERROR</span>
                <span className="text-rose-400">STATUS: HALTED</span>
              </div>
              <p className="text-rose-400 font-semibold mb-2 font-mono">
                {this.state.error?.name}: {this.state.error?.message}
              </p>
              {this.state.error?.stack && (
                <pre className="text-xs text-slate-500 overflow-x-auto max-h-48 whitespace-pre-wrap font-mono mt-3 p-3 bg-slate-950/50 rounded border border-slate-800/50 leading-5">
                  {this.state.error.stack.split('\n').slice(0, 4).join('\n')}
                </pre>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-800/60">
              <p className="text-xs text-slate-500 text-center sm:text-left">
                If this persists, please clear local storage or re-deploy.
              </p>
              <button
                onClick={this.handleReset}
                className="flex items-center gap-2 px-5 py-2.5 bg-rose-600 hover:bg-rose-500 active:scale-[0.98] transition-all rounded-lg text-sm text-white font-medium shadow-lg shadow-rose-600/15 border border-rose-500/30 font-sans"
              >
                <RefreshCw className="w-4 h-4" />
                Restore Workspace
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
