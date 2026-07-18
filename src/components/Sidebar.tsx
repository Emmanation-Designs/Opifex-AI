import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  Briefcase, 
  Code2, 
  Settings, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  LogOut, 
  User, 
  Database, 
  Sparkles,
  Command,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Sidebar() {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isProjectDropdownOpen, setIsProjectDropdownOpen] = useState(false);
  
  const { 
    projects, 
    currentProject, 
    setCurrentProject, 
    user, 
    logout,
    theme 
  } = useStore();

  const handleProjectSelect = (projId: string) => {
    const proj = projects.find(p => p.id === projId);
    if (proj) {
      setCurrentProject(proj);
      navigate(`/build`);
    }
    setIsProjectDropdownOpen(false);
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Projects', path: '/projects', icon: Briefcase },
    { name: 'Opifex Studio', path: '/build', icon: Code2 },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <aside 
      className={`relative h-screen bg-slate-50 dark:bg-slate-950 border-r border-slate-200 dark:border-slate-900 transition-all duration-300 flex flex-col z-30 selection:bg-indigo-500/10 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Brand Logo Header */}
      <div className="h-14 border-b border-slate-200 dark:border-slate-900 flex items-center justify-between px-4">
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 dark:bg-indigo-500 flex items-center justify-center text-white font-black text-lg shadow-md shadow-indigo-600/20 shrink-0">
            Ω
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-display font-semibold text-base tracking-tight text-slate-800 dark:text-slate-100 uppercase"
              >
                Opifex
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {!isCollapsed && (
          <span className="text-[10px] font-mono px-1.5 py-0.5 bg-slate-200 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/60 rounded text-slate-500 font-medium">
            v1.0.0
          </span>
        )}
      </div>

      {/* Project Quick-Switcher */}
      <div className="p-3 border-b border-slate-200 dark:border-slate-900">
        <div className="relative">
          <button
            onClick={() => !isCollapsed && setIsProjectDropdownOpen(!isProjectDropdownOpen)}
            className={`w-full flex items-center justify-between gap-2 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/60 transition-all hover:bg-slate-100 dark:hover:bg-slate-800/60 ${
              isCollapsed ? 'cursor-default justify-center pointer-events-none' : 'cursor-pointer'
            }`}
          >
            <div className="flex items-center gap-2 overflow-hidden text-left">
              <div className="p-1 bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-900/40 rounded text-indigo-600 dark:text-indigo-400 shrink-0">
                <Database className="w-3.5 h-3.5" />
              </div>
              {!isCollapsed && (
                <div className="overflow-hidden">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">
                    {currentProject ? currentProject.name : 'No Active Project'}
                  </p>
                  <p className="text-[10px] font-mono text-slate-500 truncate">
                    {currentProject ? `branch: ${currentProject.branch}` : 'Select a project'}
                  </p>
                </div>
              )}
            </div>
            {!isCollapsed && (
              <Command className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
            )}
          </button>

          {/* Project Dropdown Portal */}
          <AnimatePresence>
            {isProjectDropdownOpen && !isCollapsed && (
              <>
                <div 
                  className="fixed inset-0 z-40" 
                  onClick={() => setIsProjectDropdownOpen(false)} 
                />
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  className="absolute left-0 right-0 mt-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl py-1.5 z-50 max-h-56 overflow-y-auto"
                >
                  <div className="px-2.5 py-1 text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
                    Switch Workspace
                  </div>
                  {projects.map((proj) => (
                    <button
                      key={proj.id}
                      onClick={() => handleProjectSelect(proj.id)}
                      className={`w-full text-left px-3 py-2 text-xs flex flex-col gap-0.5 hover:bg-slate-100 dark:hover:bg-slate-800/60 transition-colors ${
                        currentProject?.id === proj.id ? 'bg-indigo-50/50 dark:bg-indigo-950/20 border-l-2 border-indigo-500' : ''
                      }`}
                    >
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        {proj.name}
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">
                        {proj.framework.toUpperCase()} • {proj.visibility}
                      </span>
                    </button>
                  ))}
                  <div className="border-t border-slate-200 dark:border-slate-800/60 mt-1.5 pt-1.5 px-1.5">
                    <button
                      onClick={() => {
                        setIsProjectDropdownOpen(false);
                        navigate('/projects?new=true');
                      }}
                      className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-md bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Create New Project
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group relative ${
                  isActive
                    ? 'bg-slate-200/60 dark:bg-slate-900 border border-slate-300/40 dark:border-slate-800/50 text-slate-900 dark:text-slate-100'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100/70 dark:hover:bg-slate-900/40 border border-transparent'
                }`
              }
            >
              <IconComponent className="w-4 h-4 shrink-0" />
              <AnimatePresence>
                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="truncate"
                  >
                    {item.name}
                  </motion.span>
                )}
              </AnimatePresence>
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom User Profile Section */}
      <div className="border-t border-slate-200 dark:border-slate-900 p-3 bg-slate-100/40 dark:bg-slate-950/20">
        {user ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2.5 overflow-hidden">
              <img 
                src={user.avatarUrl} 
                alt={user.name} 
                className="w-8 h-8 rounded-full border border-slate-300 dark:border-slate-800 object-cover shrink-0"
                referrerPolicy="no-referrer"
              />
              {!isCollapsed && (
                <div className="overflow-hidden">
                  <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate leading-tight">
                    {user.name}
                  </p>
                  <p className="text-[10px] text-slate-500 truncate mt-0.5 leading-tight">
                    {user.role || 'Contributor'}
                  </p>
                </div>
              )}
            </div>

            {!isCollapsed && (
              <button
                onClick={logout}
                className="w-full mt-1.5 flex items-center justify-center gap-1.5 py-1.5 rounded bg-slate-200 hover:bg-slate-300 dark:bg-slate-900 dark:hover:bg-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 transition-colors border border-slate-300/40 dark:border-slate-800/60"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            )}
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
        className="absolute bottom-16 -right-3 w-6 h-6 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 shadow-md transition-transform active:scale-95 z-40"
      >
        {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>
    </aside>
  );
}
