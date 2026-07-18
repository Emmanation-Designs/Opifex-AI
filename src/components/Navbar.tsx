import React from 'react';
import { useLocation } from 'react-router-dom';
import { 
  Sun, 
  Moon, 
  Search, 
  Terminal, 
  HelpCircle, 
  Circle,
  ExternalLink,
  Github
} from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Navbar() {
  const location = useLocation();
  const { theme, toggleTheme, currentProject } = useStore();

  // Determine current breadcrumb structure
  const getBreadcrumbs = () => {
    const path = location.pathname;
    if (path === '/') return ['Workspace', 'Dashboard'];
    if (path.startsWith('/projects')) return ['Workspace', 'Projects'];
    if (path.startsWith('/build')) return ['Studio', currentProject ? currentProject.name : 'Opifex Editor'];
    if (path.startsWith('/settings')) return ['System', 'Configuration Settings'];
    if (path.startsWith('/auth')) return ['Gateway', 'Authentication'];
    return ['Opifex', 'Not Found'];
  };

  const breadcrumbs = getBreadcrumbs();

  // Container status styling
  const getStatusColor = () => {
    if (!currentProject) return 'bg-slate-400 border-slate-500 text-slate-500';
    switch (currentProject.status) {
      case 'running':
        return 'bg-emerald-500 border-emerald-400 text-emerald-500 shadow-emerald-500/20';
      case 'idle':
        return 'bg-amber-500 border-amber-400 text-amber-500 shadow-amber-500/20';
      case 'error':
        return 'bg-rose-500 border-rose-400 text-rose-500 shadow-rose-500/20 animate-pulse';
      default:
        return 'bg-slate-400 border-slate-500 text-slate-500';
    }
  };

  return (
    <header className="h-14 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 flex items-center justify-between px-6 shrink-0 selection:bg-indigo-500/10">
      {/* Left: Breadcrumbs */}
      <div className="flex items-center gap-2">
        <Terminal className="w-4 h-4 text-slate-400 dark:text-slate-500" />
        <span className="text-xs text-slate-400 dark:text-slate-500 font-medium select-none">
          {breadcrumbs[0]}
        </span>
        <span className="text-[10px] text-slate-300 dark:text-slate-800 select-none">/</span>
        <span className="text-xs text-slate-800 dark:text-slate-200 font-semibold truncate max-w-xs">
          {breadcrumbs[1]}
        </span>

        {currentProject && location.pathname.startsWith('/build') && (
          <div className="ml-4 flex items-center gap-1.5 px-2 py-0.5 bg-slate-100 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/80 rounded-full select-none">
            <span className={`w-1.5 h-1.5 rounded-full ${getStatusColor()}`} />
            <span className="text-[10px] font-mono font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {currentProject.status}
            </span>
          </div>
        )}
      </div>

      {/* Center: Search input mockup */}
      <div className="hidden md:flex items-center w-80 relative">
        <Search className="w-3.5 h-3.5 absolute left-3 text-slate-400 dark:text-slate-500 pointer-events-none" />
        <input 
          type="text" 
          placeholder="Quick Action (Press ⌘K)" 
          className="w-full pl-9 pr-3 py-1.5 bg-slate-100 dark:bg-slate-900 border border-transparent dark:border-slate-800/40 rounded-lg text-xs placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500 transition-all shadow-inner"
          readOnly
        />
        <div className="absolute right-2 flex items-center gap-0.5 px-1.5 py-0.5 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded text-[9px] font-mono text-slate-400 select-none">
          <span>⌘</span><span>K</span>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-3">
        {/* Connection status (simulation) */}
        <div className="flex items-center gap-1.5 select-none text-[11px] font-medium text-slate-400 dark:text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span className="hidden sm:inline">Gateway Connection Established</span>
        </div>

        <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800" />

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all hover:scale-105 active:scale-95"
          title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Documentation Helper link */}
        <a
          href="https://ai.studio/build"
          target="_blank"
          rel="noopener noreferrer"
          className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all hover:scale-105 active:scale-95"
          title="Opifex Platform Docs"
        >
          <HelpCircle className="w-4 h-4" />
        </a>
      </div>
    </header>
  );
}
