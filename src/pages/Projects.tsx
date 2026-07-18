import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Trash2, 
  Database, 
  GitBranch, 
  Lock, 
  Globe, 
  Terminal, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  AlertCircle,
  X
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { Project } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Projects() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { projects, addProject, deleteProject, setCurrentProject } = useStore();

  const [searchQuery, setSearchQuery] = useState('');
  const [frameworkFilter, setFrameworkFilter] = useState<'all' | 'react' | 'node' | 'static'>('all');
  const [isCreateOpen, setIsCreateOpen] = useState(false);

  // Form states for creating a project
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [framework, setFramework] = useState<'react' | 'node' | 'static'>('react');
  const [visibility, setVisibility] = useState<'private' | 'public'>('private');
  const [branch, setBranch] = useState('main');
  const [error, setError] = useState('');

  // Check query params to open modal directly (from Home dashboard trigger)
  useEffect(() => {
    if (searchParams.get('new') === 'true') {
      setIsCreateOpen(true);
      // clear search param
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please provide a project name');
      return;
    }

    const created = addProject({
      name: name.trim(),
      description: description.trim() || 'No description provided.',
      visibility,
      branch: branch.trim() || 'main',
      framework,
      envVars: []
    });

    // Reset form
    setName('');
    setDescription('');
    setFramework('react');
    setVisibility('private');
    setBranch('main');
    setIsCreateOpen(false);

    // Set as active and navigate to build workspace
    setCurrentProject(created);
    navigate('/build');
  };

  const filteredProjects = projects.filter(proj => {
    const matchesSearch = proj.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          proj.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFramework = frameworkFilter === 'all' ? true : proj.framework === frameworkFilter;
    return matchesSearch && matchesFramework;
  });

  const getStatusBadge = (status: Project['status']) => {
    switch (status) {
      case 'running':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-500 bg-emerald-500/10 dark:bg-emerald-500/5 px-2 py-0.5 rounded-full border border-emerald-500/20">
            <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" /> Running
          </span>
        );
      case 'idle':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-500 bg-slate-500/10 dark:bg-slate-500/5 px-2 py-0.5 rounded-full border border-slate-500/20">
            <span className="w-1 h-1 rounded-full bg-slate-500" /> Idle
          </span>
        );
      case 'error':
        return (
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-500 bg-rose-500/10 dark:bg-rose-500/5 px-2 py-0.5 rounded-full border border-rose-500/20">
            <span className="w-1 h-1 rounded-full bg-rose-500" /> Crash Detected
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-6 selection:bg-indigo-500/10">
      {/* Page Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-800 dark:text-white">
            Workspace Projects
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Access and manage sandbox servers linked to your account.
          </p>
        </div>
        <button
          onClick={() => setIsCreateOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm rounded-lg shadow-lg shadow-indigo-600/10 border border-indigo-500/20 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Create Project
        </button>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm">
        {/* Search Input */}
        <div className="flex-1 relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search projects by name, description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/60 rounded-lg text-xs text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        {/* Framework toggle filters */}
        <div className="flex items-center gap-1.5 self-start md:self-auto overflow-x-auto">
          {(['all', 'react', 'node', 'static'] as const).map((filt) => (
            <button
              key={filt}
              onClick={() => setFrameworkFilter(filt)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors shrink-0 ${
                frameworkFilter === filt
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              {filt === 'all' ? 'All Frameworks' : filt}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((proj) => (
            <motion.div
              layout
              key={proj.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-900/80 rounded-xl shadow-sm hover:shadow-md hover:border-slate-300 dark:hover:border-slate-800 transition-all flex flex-col group overflow-hidden"
            >
              <div className="p-5 flex-1 space-y-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-1 overflow-hidden">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200 text-base tracking-tight truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {proj.name}
                    </h3>
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 font-mono">
                      <GitBranch className="w-3.5 h-3.5 text-slate-400" />
                      <span>{proj.branch}</span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 items-end">
                    {getStatusBadge(proj.status)}
                    <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 text-slate-500 dark:text-slate-400 rounded uppercase">
                      {proj.framework}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {proj.description}
                </p>

                {/* Environment Variables Summary count */}
                {proj.envVars.length > 0 && (
                  <div className="pt-2 flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 dark:text-slate-400 font-mono">
                    <Database className="w-3.5 h-3.5 text-slate-400" />
                    <span>{proj.envVars.length} Environment Variables bound</span>
                  </div>
                )}
              </div>

              {/* Card Footer Actions */}
              <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-900/60 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setCurrentProject(proj);
                    navigate('/build');
                  }}
                  className="flex items-center gap-1 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                >
                  Configure Workspace <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-1">
                  {proj.url && (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                      title="Launch hosted container"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    onClick={() => deleteProject(proj.id)}
                    className="p-1.5 rounded text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                    title="Terminate database resources"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="col-span-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-xl p-12 text-center flex flex-col items-center justify-center gap-3">
            <Database className="w-8 h-8 text-slate-300 dark:text-slate-600 animate-bounce" />
            <p className="font-semibold text-slate-700 dark:text-slate-300">No projects found</p>
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
              Adjust your filters or use the bootstrap button above to generate a new active workspace environment.
            </p>
          </div>
        )}
      </div>

      {/* Creation Modal Drawer Portal */}
      <AnimatePresence>
        {isCreateOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCreateOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Modal dialog box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="fixed inset-0 m-auto max-w-md w-full h-fit bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-xl p-6 shadow-2xl z-50 selection:bg-indigo-500/10"
            >
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-900 pb-3.5 mb-5">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-indigo-50 dark:bg-indigo-950/50 border border-indigo-200 dark:border-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-lg">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h2 className="font-display font-semibold text-lg text-slate-800 dark:text-white">
                    Bootstrap Project
                  </h2>
                </div>
                <button
                  onClick={() => setIsCreateOpen(false)}
                  className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {error && (
                <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-lg text-rose-500 text-xs flex items-center gap-2 mb-4">
                  <AlertCircle className="w-4 h-4" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleCreateProject} className="space-y-4">
                {/* Project Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                    Project Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. opifex-auth-system"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {/* Project Description */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                    Description
                  </label>
                  <textarea
                    placeholder="Provide a high-level summary of this workspace purpose..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 resize-none"
                  />
                </div>

                {/* Framework Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                    Target Runtime
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {([
                      { id: 'react', label: 'React' },
                      { id: 'static', label: 'Static' },
                      { id: 'node', label: 'Node API' }
                    ] as const).map((fw) => (
                      <button
                        type="button"
                        key={fw.id}
                        onClick={() => setFramework(fw.id)}
                        className={`py-2 rounded-lg text-xs font-medium border transition-colors ${
                          framework === fw.id
                            ? 'bg-indigo-50 dark:bg-indigo-950/30 border-indigo-500 text-indigo-600 dark:text-indigo-400'
                            : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                        }`}
                      >
                        {fw.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Row: Visibility & Branch */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Visibility */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                      Visibility
                    </label>
                    <div className="flex border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden text-xs">
                      <button
                        type="button"
                        onClick={() => setVisibility('private')}
                        className={`flex-1 py-2 flex items-center justify-center gap-1 transition-colors ${
                          visibility === 'private'
                            ? 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold'
                            : 'bg-slate-50 dark:bg-slate-900 text-slate-400'
                        }`}
                      >
                        <Lock className="w-3.5 h-3.5" /> Private
                      </button>
                      <button
                        type="button"
                        onClick={() => setVisibility('public')}
                        className={`flex-1 py-2 flex items-center justify-center gap-1 transition-colors ${
                          visibility === 'public'
                            ? 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-100 font-semibold'
                            : 'bg-slate-50 dark:bg-slate-900 text-slate-400'
                        }`}
                      >
                        <Globe className="w-3.5 h-3.5" /> Public
                      </button>
                    </div>
                  </div>

                  {/* Branch name */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider font-mono">
                      Production Branch
                    </label>
                    <input
                      type="text"
                      placeholder="main"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-200 dark:border-slate-900 pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsCreateOpen(false)}
                    className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold rounded-lg border border-transparent dark:border-slate-800/80 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-lg shadow-indigo-600/15 border border-indigo-500/20 transition-all active:scale-[0.99]"
                  >
                    Confirm Boot
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
