import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  History, 
  Plus, 
  Briefcase, 
  Grid, 
  LayoutDashboard, 
  BookOpen, 
  LogOut, 
  User, 
  Settings,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Bell,
  Search,
  Key
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { AuthService } from '../services/authService';

export default function Sidebar() {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { user, logout, addProject, setCurrentProject } = useStore();

  const handleCreateNewApp = () => {
    const newProj = addProject({
      name: `Untitled Opifex App`,
      description: `Create beautiful web applications with Gemini backend and responsive layouts.`,
      visibility: 'private',
      branch: 'main',
      framework: 'react',
      envVars: []
    });
    setCurrentProject(newProj);
    navigate('/build');
  };

  return (
    <aside 
      className={`relative h-screen bg-[#0c0c0e] border-r border-[#1f1f23] transition-all duration-300 flex flex-col z-30 select-none ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* 1. Brand Logo Header */}
      <div className="h-14 border-b border-[#1f1f23] flex items-center justify-between px-4">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white font-black text-lg shadow-md shadow-indigo-600/20 shrink-0">
            Ω
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="flex flex-col text-left"
              >
                <span className="font-display font-semibold text-sm tracking-tight text-slate-100 uppercase leading-none">
                  Opifex Studio
                </span>
                <span className="text-[10px] font-mono text-slate-500 mt-1 uppercase tracking-widest">
                  AI Orchestrator
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 2. Navigation Content */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6 scrollbar-none">
        
        {/* EXPLORE Section */}
        <div className="space-y-1.5">
          {!isCollapsed && (
            <p className="px-3 text-[10px] font-mono font-bold tracking-wider text-slate-500 uppercase">
              Explore
            </p>
          )}
          <div className="space-y-0.5">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-[#18181b] border border-[#27272a] text-slate-100'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]/40 border border-transparent'
                }`
              }
            >
              <Terminal className="w-4 h-4 text-indigo-400 shrink-0" />
              {!isCollapsed && <span>Playground</span>}
            </NavLink>

            <button
              onClick={() => navigate('/projects')}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-[#18181b]/40 transition-all border border-transparent text-left"
            >
              <History className="w-4 h-4 text-emerald-400 shrink-0" />
              {!isCollapsed && <span>History</span>}
            </button>
          </div>
        </div>

        {/* BUILD Section */}
        <div className="space-y-1.5">
          {!isCollapsed && (
            <p className="px-3 text-[10px] font-mono font-bold tracking-wider text-slate-500 uppercase">
              Build
            </p>
          )}
          <div className="space-y-2">
            {/* Highly Styled + New App button */}
            <button
              onClick={handleCreateNewApp}
              className={`w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-[#1e1b4b]/30 hover:bg-[#1e1b4b]/50 border border-indigo-500/20 hover:border-indigo-500/40 text-indigo-300 hover:text-indigo-200 text-xs font-semibold tracking-wide transition-all ${
                isCollapsed ? 'p-2' : ''
              }`}
            >
              <Plus className="w-4 h-4 shrink-0 text-indigo-400" />
              {!isCollapsed && <span>New app</span>}
            </button>

            <div className="space-y-0.5">
              <NavLink
                to="/projects"
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all group ${
                    isActive
                      ? 'bg-[#18181b] border border-[#27272a] text-slate-100'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]/40 border border-transparent'
                  }`
                }
              >
                <Briefcase className="w-4 h-4 text-amber-400 shrink-0" />
                {!isCollapsed && <span>My apps</span>}
              </NavLink>

              <button
                onClick={() => navigate('/')}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-[#18181b]/40 transition-all border border-transparent text-left"
              >
                <Grid className="w-4 h-4 text-rose-400 shrink-0" />
                {!isCollapsed && <span>Gallery</span>}
              </button>
            </div>
          </div>
        </div>

        {/* MANAGE Section */}
        <div className="space-y-1.5">
          {!isCollapsed && (
            <p className="px-3 text-[10px] font-mono font-bold tracking-wider text-slate-500 uppercase">
              Manage
            </p>
          )}
          <div className="space-y-0.5">
            <NavLink
              to="/settings"
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-[#18181b] border border-[#27272a] text-slate-100'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]/40 border border-transparent'
                }`
              }
            >
              <LayoutDashboard className="w-4 h-4 text-sky-400 shrink-0" />
              {!isCollapsed && <span>Dashboard</span>}
            </NavLink>

            <a
              href="https://ai.studio"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-[#18181b]/40 transition-all border border-transparent"
            >
              <BookOpen className="w-4 h-4 text-purple-400 shrink-0" />
              {!isCollapsed && <span>Documentation</span>}
            </a>
          </div>
        </div>

        {/* Upgrade Prompt Promo card */}
        {!isCollapsed && (
          <div className="p-4 bg-gradient-to-br from-[#121214] to-[#18181c] border border-indigo-500/15 rounded-2xl relative overflow-hidden text-left mt-4 shadow-lg shadow-black/40">
            <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/10 rounded-full blur-xl pointer-events-none" />
            <Sparkles className="w-5 h-5 text-indigo-400 mb-2 animate-pulse" />
            <h4 className="text-xs font-semibold text-slate-200 font-display">Upgrade to unlock more</h4>
            <p className="text-[10px] text-slate-500 leading-normal mt-1">
              Access higher limits, Pro models, and more.
            </p>
            <button
              type="button"
              className="mt-3 w-full py-1.5 px-3 bg-white hover:bg-slate-200 text-black font-semibold rounded-lg text-[10px] transition-colors"
            >
              Get trial
            </button>
          </div>
        )}
      </div>

      {/* 3. Bottom User Profile Section */}
      <div className="border-t border-[#1f1f23] p-3 bg-[#09090b]">
        {user ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 overflow-hidden">
                <img 
                  src={user.avatarUrl} 
                  alt={user.name} 
                  className="w-8 h-8 rounded-full border border-[#27272a] object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                {!isCollapsed && (
                  <div className="overflow-hidden text-left">
                    <p className="text-xs font-semibold text-slate-200 truncate leading-tight">
                      {user.name}
                    </p>
                    <p className="text-[10px] text-slate-500 truncate mt-0.5 leading-tight">
                      {user.email || 'developer@opifex.run'}
                    </p>
                  </div>
                )}
              </div>
              
              {!isCollapsed && (
                <div className="flex items-center gap-1 shrink-0">
                  <button 
                    onClick={() => navigate('/settings')}
                    className="p-1 text-slate-500 hover:text-slate-300 rounded hover:bg-[#18181b]"
                    title="Settings"
                  >
                    <Settings className="w-3.5 h-3.5" />
                  </button>
                  <button 
                    onClick={async () => {
                      await AuthService.signOut();
                      logout();
                      navigate('/auth');
                    }}
                    className="p-1 text-slate-500 hover:text-rose-400 rounded hover:bg-[#18181b]"
                    title="Sign Out"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate('/auth')}
            className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/10 transition-colors"
          >
            <User className="w-3.5 h-3.5" />
            {!isCollapsed && <span>Identify Architect</span>}
          </button>
        )}
      </div>

      {/* Sidebar Collapse Toggle Trigger button */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute bottom-16 -right-3 w-6 h-6 rounded-full bg-[#18181b] border border-[#27272a] flex items-center justify-center text-slate-500 hover:text-slate-200 shadow-md transition-transform active:scale-95 z-40"
      >
        {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>
    </aside>
  );
}
