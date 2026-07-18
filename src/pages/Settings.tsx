import React, { useState } from 'react';
import { 
  Settings as SettingsIcon, 
  Database, 
  ShieldCheck, 
  Cpu, 
  Cloud, 
  KeyRound, 
  Check, 
  ExternalLink,
  ChevronRight,
  Info,
  Server
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { motion } from 'motion/react';

export default function Settings() {
  const { currentProject, updateProject } = useStore();
  const [activeTab, setActiveTab] = useState<'general' | 'integrations' | 'billing'>('general');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // General settings state
  const [projectName, setProjectName] = useState(currentProject?.name || '');
  const [projectDesc, setProjectDesc] = useState(currentProject?.description || '');
  const [projectBranch, setProjectBranch] = useState(currentProject?.branch || 'main');

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentProject && projectName.trim()) {
      updateProject(currentProject.id, {
        name: projectName.trim(),
        description: projectDesc.trim(),
        branch: projectBranch.trim()
      });
    }
  };

  return (
    <div className="p-6 md:p-8 max-w-4xl mx-auto space-y-6 selection:bg-indigo-500/10">
      {/* Title */}
      <div>
        <h1 className="text-2xl font-display font-semibold tracking-tight text-slate-800 dark:text-white">
          Workspace Settings
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Manage system properties, server clusters, and integration credentials.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-900 pb-[1px] text-xs font-semibold uppercase tracking-wider text-slate-400 gap-6 select-none">
        {([
          { id: 'general', label: 'General Preferences', icon: SettingsIcon },
          { id: 'integrations', label: 'API Integrations', icon: KeyRound },
          { id: 'billing', label: 'Billing & Quotas', icon: Cpu }
        ] as const).map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-3 flex items-center gap-2 border-b-2 font-bold cursor-pointer transition-colors ${
                isActive
                  ? 'border-indigo-600 text-slate-800 dark:text-white'
                  : 'border-transparent hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-900 rounded-xl p-6 shadow-sm">
        {activeTab === 'general' && (
          <form onSubmit={handleSaveGeneral} className="space-y-6">
            <h3 className="font-display font-semibold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-200 dark:border-slate-900 pb-3">
              Workspace Profile Configuration
            </h3>

            <div className="space-y-4">
              {/* Project ID (Read-only) */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono">
                  Sandbox Namespace ID
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={currentProject?.id || 'no-active-workspace'}
                    className="flex-1 px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-lg text-xs font-mono text-slate-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleCopy(currentProject?.id || '', 'projid')}
                    className="px-3 py-2 text-xs bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 rounded-lg text-slate-600 dark:text-slate-300 font-semibold"
                  >
                    {copiedKey === 'projid' ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              {/* Project Name */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono">
                  Project Workspace Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Workspace identifier"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono">
                  Description / Metadata
                </label>
                <textarea
                  placeholder="Summary of scope..."
                  value={projectDesc}
                  onChange={(e) => setProjectDesc(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500 resize-none"
                />
              </div>

              {/* Branch */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest font-mono">
                  Default Target Branch
                </label>
                <input
                  type="text"
                  placeholder="main"
                  value={projectBranch}
                  onChange={(e) => setProjectBranch(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-lg text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-900 pt-4 flex justify-end">
              <button
                type="submit"
                disabled={!projectName.trim()}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded-lg shadow-lg shadow-indigo-600/15 border border-indigo-500/20 transition-all disabled:opacity-50"
              >
                Save Preferences
              </button>
            </div>
          </form>
        )}

        {activeTab === 'integrations' && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 dark:border-slate-900 pb-3">
              <h3 className="font-display font-semibold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                API Key Protection Architecture
              </h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Opifex routes all interactions server-side using secure cloud environments. Private API keys and databases (including your **Supabase cluster credentials** and **Gemini AI credentials**) are strictly contained and never leaked to the client browser.
              </p>
            </div>

            <div className="space-y-4">
              {/* Gemini SDK Integrator */}
              <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Google Gemini AI Engine</span>
                    <span className="text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-500 px-1.5 py-0.5 rounded border border-indigo-500/20">READY</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
                    Connected to Gemini-2.5-flash endpoint for code synthesis. Configured inside `.env.example`.
                  </p>
                </div>
                <div className="text-xs font-semibold text-slate-400 font-mono">
                  SECURED
                </div>
              </div>

              {/* Supabase Cluster Database */}
              <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Supabase Cloud PostgreSQL</span>
                    <span className="text-[9px] font-mono font-bold bg-indigo-500/10 text-indigo-500 px-1.5 py-0.5 rounded border border-indigo-500/20">STABLE</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
                    Provides active table replication and secure Row Level Security (RLS) policies for metadata storage.
                  </p>
                </div>
                <div className="text-xs font-semibold text-slate-400 font-mono">
                  CONNECTED
                </div>
              </div>

              {/* GitHub OAuth App */}
              <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-xl border border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-800 dark:text-slate-200">GitHub Repository Sync</span>
                    <span className="text-[9px] font-mono font-bold bg-slate-200 dark:bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded border border-slate-300/40 dark:border-slate-800/60">STANDBY</span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
                    Allows automated repo exports, pull requests, and commit synchronization. (Planned integration stage).
                  </p>
                </div>
                <button className="px-3 py-1.5 bg-slate-200 dark:bg-slate-900 hover:bg-slate-300 text-slate-700 dark:text-slate-300 rounded text-[11px] font-semibold border border-slate-300/40 dark:border-slate-800/60 transition-colors">
                  Enable
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'billing' && (
          <div className="space-y-6">
            <h3 className="font-display font-semibold text-sm text-slate-800 dark:text-slate-100 flex items-center gap-2 border-b border-slate-200 dark:border-slate-900 pb-3">
              Active Resource Quota Limits
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Card 1: active plan */}
              <div className="p-4 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-200/60 dark:border-slate-800/60 space-y-1.5">
                <span className="text-[9px] font-mono uppercase text-slate-400">Current Workspace Tier</span>
                <h4 className="font-bold text-lg text-slate-800 dark:text-white font-display">Creator Sandbox (Pro)</h4>
                <p className="text-[11px] text-slate-500 leading-relaxed">
                  Includes 4 isolated sandbox core runtimes and unlimited server-side API proxy execution.
                </p>
              </div>

              {/* Card 2: container hours usage */}
              <div className="p-4 bg-slate-50 dark:bg-slate-900/30 rounded-xl border border-slate-200/60 dark:border-slate-800/60 space-y-2">
                <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
                  <span>ACTIVE RUNTIME HOUR QUOTA</span>
                  <span>14.2 / 50.0 Hours</span>
                </div>
                <h4 className="font-bold text-lg text-slate-800 dark:text-white font-display">14.2 Hours Core usage</h4>
                <div className="h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-indigo-500 rounded-full" style={{ width: '28.4%' }} />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
