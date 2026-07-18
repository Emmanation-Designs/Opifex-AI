import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Terminal, 
  Zap, 
  Server, 
  Cpu, 
  Layers, 
  ArrowRight, 
  Activity,
  GitBranch,
  ExternalLink,
  BookOpen
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { motion } from 'motion/react';

export default function Home() {
  const navigate = useNavigate();
  const { projects, stats, refreshStats, setCurrentProject, addProject, user } = useStore();

  // Periodically refresh stats to simulate live containers
  useEffect(() => {
    const interval = setInterval(() => {
      refreshStats();
    }, 4000);
    return () => clearInterval(interval);
  }, [refreshStats]);

  const handleTemplateSelect = (framework: 'react' | 'static' | 'node', templateName: string) => {
    const newProj = addProject({
      name: `${templateName} App`,
      description: `Bootstrapped workspace based on the official ${framework.toUpperCase()} template schema.`,
      visibility: 'private',
      branch: 'main',
      framework,
      envVars: []
    });
    setCurrentProject(newProj);
    navigate('/build');
  };

  const getGreeting = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Good morning';
    if (hours < 18) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 selection:bg-indigo-500/10">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-40 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="space-y-1 z-10">
          <h1 className="text-2xl md:text-3xl font-display font-semibold tracking-tight text-slate-800 dark:text-white flex items-center gap-2">
            {getGreeting()}, <span className="text-indigo-600 dark:text-indigo-400">{user ? user.name : 'Architect'}</span>
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed max-w-2xl">
            Welcome to the Opifex Core Orchestrator. Manage your full-stack container environments, monitor sandbox instances, and construct code using the AI Studio builder.
          </p>
        </div>
        <button
          onClick={() => navigate('/projects?new=true')}
          className="flex items-center justify-center gap-2 px-4.5 py-2.5 bg-indigo-600 hover:bg-indigo-500 active:scale-98 text-white rounded-lg text-sm font-semibold shadow-lg shadow-indigo-600/15 border border-indigo-500/30 transition-all shrink-0 z-10"
        >
          <Plus className="w-4 h-4" />
          Create New Project
        </button>
      </div>

      {/* Bento Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Containers */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-800 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wider uppercase font-mono">Running Containers</span>
            <div className="p-2 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 border border-indigo-100 dark:border-indigo-900/50 rounded-lg">
              <Server className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 space-y-1">
            <p className="text-3xl font-bold font-display text-slate-800 dark:text-slate-100">{stats.activeContainers}</p>
            <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Proxy routing optimized</span>
            </div>
          </div>
        </div>

        {/* Stat 2: Total Builds */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-800 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wider uppercase font-mono">Completed Builds</span>
            <div className="p-2 bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-900/50 rounded-lg">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 space-y-1">
            <p className="text-3xl font-bold font-display text-slate-800 dark:text-slate-100">{stats.totalBuilds}</p>
            <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-mono">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>SLA build-time: 4.8s</span>
            </div>
          </div>
        </div>

        {/* Stat 3: CPU Telemetry */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-800 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wider uppercase font-mono">CPU Core Load</span>
            <div className="p-2 bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50 rounded-lg">
              <Cpu className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-baseline justify-between">
              <p className="text-3xl font-bold font-display text-slate-800 dark:text-slate-100">{stats.cpuUsage}%</p>
              <span className="text-[10px] font-mono text-slate-500">4 Cores active</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-rose-500 rounded-full"
                animate={{ width: `${stats.cpuUsage}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>

        {/* Stat 4: Memory Buffer */}
        <div className="bg-white dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm flex flex-col justify-between group hover:border-slate-300 dark:hover:border-slate-800 transition-colors">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tracking-wider uppercase font-mono">RAM Buffer Allocation</span>
            <div className="p-2 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50 rounded-lg">
              <Activity className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-4 space-y-2">
            <div className="flex items-baseline justify-between">
              <p className="text-3xl font-bold font-display text-slate-800 dark:text-slate-100">{stats.memoryUsage}%</p>
              <span className="text-[10px] font-mono text-slate-500">2.0 GB / 4.0 GB</span>
            </div>
            <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-emerald-500 rounded-full"
                animate={{ width: `${stats.memoryUsage}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Columns: Templates & Recent projects */}
        <div className="lg:col-span-2 space-y-6">
          {/* Templates Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-tight text-slate-800 dark:text-slate-100 font-display">
                Bootstrap Sandbox Template
              </h2>
              <span className="text-xs text-slate-400 dark:text-slate-500">Ready in 2 seconds</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Template React */}
              <div 
                onClick={() => handleTemplateSelect('react', 'React Vite')}
                className="bg-white dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm cursor-pointer hover:border-indigo-500 hover:scale-[1.01] active:scale-[0.99] transition-all group"
              >
                <div className="p-2.5 w-10 h-10 rounded-lg bg-indigo-500/10 text-indigo-500 border border-indigo-500/20 mb-4 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Terminal className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm tracking-tight">React + Vite</h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Fast React single page app with full Tailwind CSS environment.
                </p>
              </div>

              {/* Template Static */}
              <div 
                onClick={() => handleTemplateSelect('static', 'Static Card')}
                className="bg-white dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm cursor-pointer hover:border-indigo-500 hover:scale-[1.01] active:scale-[0.99] transition-all group"
              >
                <div className="p-2.5 w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 mb-4 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm tracking-tight">Static Portfolio</h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Clean responsive site optimized for displays.
                </p>
              </div>

              {/* Template API Server */}
              <div 
                onClick={() => handleTemplateSelect('node', 'Express API')}
                className="bg-white dark:bg-slate-950 p-5 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm cursor-pointer hover:border-indigo-500 hover:scale-[1.01] active:scale-[0.99] transition-all group"
              >
                <div className="p-2.5 w-10 h-10 rounded-lg bg-rose-500/10 text-rose-500 border border-rose-500/20 mb-4 flex items-center justify-center group-hover:bg-rose-600 group-hover:text-white transition-colors">
                  <Server className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm tracking-tight">Express API Server</h3>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                  Backend API server skeleton using Express & Node modules.
                </p>
              </div>
            </div>
          </div>

          {/* Recent active projects */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-tight text-slate-800 dark:text-slate-100 font-display">
                Active Projects Workspace
              </h2>
              <button 
                onClick={() => navigate('/projects')}
                className="text-xs text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1 font-medium"
              >
                View All Projects <ArrowRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-3">
              {projects.slice(0, 2).map((proj) => (
                <div 
                  key={proj.id}
                  onClick={() => {
                    setCurrentProject(proj);
                    navigate('/build');
                  }}
                  className="bg-white dark:bg-slate-950 p-4.5 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm hover:border-indigo-500 dark:hover:border-indigo-500/50 cursor-pointer flex items-center justify-between gap-4 transition-all"
                >
                  <div className="space-y-1 overflow-hidden">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm tracking-tight truncate">
                        {proj.name}
                      </span>
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 bg-slate-100 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/80 text-slate-500 rounded">
                        {proj.framework}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate max-w-md">
                      {proj.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="hidden sm:flex flex-col items-end font-mono text-[10px] text-slate-400">
                      <span>branch: {proj.branch}</span>
                      <span>updated: {new Date(proj.updatedAt).toLocaleDateString()}</span>
                    </div>
                    <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-lg text-slate-400 group-hover:text-slate-600">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right 1 Column: System Logs & Resources */}
        <div className="space-y-6">
          {/* Engineering Feed logs */}
          <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm p-5 flex flex-col h-[340px]">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-900 pb-3 mb-3">
              <h3 className="text-sm font-semibold tracking-tight text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Terminal className="w-4 h-4 text-slate-400" />
                Live Container Event Loop
              </h3>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 font-mono text-[11px] leading-relaxed pr-1">
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded border border-slate-200/50 dark:border-slate-800/50">
                <span className="text-indigo-400 font-bold">[OPIFEX] </span>
                <span className="text-slate-500 dark:text-slate-400">Security container sandbox active. Ready for API stream bindings.</span>
              </div>
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded border border-slate-200/50 dark:border-slate-800/50">
                <span className="text-emerald-500 font-bold">[POSTGRES] </span>
                <span className="text-slate-500 dark:text-slate-400">Supabase gateway authenticated securely to primary cluster db.</span>
              </div>
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded border border-slate-200/50 dark:border-slate-800/50">
                <span className="text-indigo-400 font-bold">[OPIFEX] </span>
                <span className="text-slate-500 dark:text-slate-400">Theme persistence mapping parsed from local system client metadata.</span>
              </div>
              <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded border border-slate-200/50 dark:border-slate-800/50">
                <span className="text-amber-500 font-bold">[COMPILER] </span>
                <span className="text-slate-500 dark:text-slate-400">Tree shaking optimization removed 12 unused vendor bundles successfully.</span>
              </div>
            </div>
          </div>

          {/* Documentation Resources */}
          <div className="bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-900/80 shadow-sm p-5 space-y-4">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-slate-400" />
              Platform Guidelines
            </h3>
            <div className="space-y-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              <a 
                href="https://ai.studio/build" 
                target="_blank" 
                className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-900/40 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors group"
              >
                <span>Read AI Studio developer logs</span>
                <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
              </a>
              <a 
                href="https://supabase.com" 
                target="_blank" 
                className="flex items-center justify-between p-2.5 bg-slate-50 dark:bg-slate-900/40 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors group"
              >
                <span>Explore Supabase server schemas</span>
                <ExternalLink className="w-3 h-3 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
