import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Mic, 
  Plus, 
  ArrowRight,
  Database,
  Chrome,
  Smartphone,
  FileText,
  Mail,
  Calendar,
  CloudLightning,
  Boxes,
  CodeXml,
  Compass
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { motion } from 'motion/react';

export default function Home() {
  const navigate = useNavigate();
  const { addProject, setCurrentProject, user } = useStore();
  const [promptValue, setPromptValue] = useState('');

  const handleStartApp = (customPrompt?: string) => {
    const finalPrompt = customPrompt || promptValue.trim() || "My New Workspace Application";
    const name = finalPrompt.split('\n')[0].substring(0, 32);

    const newProj = addProject({
      name: name || "Untitled Workspace",
      description: `Bootstrapped with natural language prompt: "${finalPrompt}"`,
      visibility: 'private',
      branch: 'main',
      framework: 'react',
      envVars: []
    });

    setCurrentProject(newProj);
    navigate('/build');
  };

  const suggestions = [
    { label: 'Build an Android app', icon: Smartphone },
    { label: 'Google Drive', icon: Database },
    { label: 'Google Sheets', icon: FileText },
    { label: 'Gmail', icon: Mail },
    { label: 'Google Calendar', icon: Calendar },
  ];

  const galleryApps = [
    {
      title: 'Fullstack Taskmaster',
      description: 'A beautiful task planner with local storage persistence and sub-board scheduling.',
      tags: ['React', 'Tailwind'],
      prompt: 'Build a fullstack Taskmaster dashboard with sub-task pipelines and priority filters.'
    },
    {
      title: 'AI Music Assistant',
      description: 'Interactive audio controller with custom rhythm presets, sound visualizations, and metadata logs.',
      tags: ['Audio API', 'D3'],
      prompt: 'Create a responsive synthesizer and ambient sound visualizer for focus study.'
    },
    {
      title: 'SaaS Analytics Deck',
      description: 'A multi-metric workspace featuring real-time conversion graphs, data tables, and CSV exports.',
      tags: ['Recharts', 'Vite'],
      prompt: 'Build a premium analytics dashboard with conversion charts and custom filters.'
    }
  ];

  return (
    <div className="min-h-full bg-[#09090b] text-[#fafafa] flex flex-col justify-between py-12 px-6 md:px-12 selection:bg-indigo-500/10 relative overflow-hidden">
      {/* Background radial effects */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#1e1b4b]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="max-w-3xl w-full mx-auto space-y-12 z-10 my-auto">
        
        {/* Title Prompt Brand */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-light tracking-tight text-white flex items-center justify-center gap-3">
            <span>Build your ideas with</span>
            <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-indigo-300 bg-clip-text text-transparent font-medium">Gemini</span>
            {/* Spark Vector */}
            <motion.div
              animate={{ rotate: [0, 10, 0], scale: [1, 1.05, 1] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="inline-flex shrink-0"
            >
              <svg className="w-8 h-8 md:w-10 md:h-10 text-indigo-400" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z" fill="currentColor" />
              </svg>
            </motion.div>
          </h1>
        </div>

        {/* Action Form Textarea Bar */}
        <div className="space-y-4">
          <div className="bg-[#131314] border border-[#202024] hover:border-[#27272c] rounded-2xl p-4.5 shadow-2xl relative group transition-colors">
            {/* Upper subtle glare */}
            <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-indigo-500/10 to-transparent" />

            <textarea
              value={promptValue}
              onChange={(e) => setPromptValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleStartApp();
                }
              }}
              placeholder="Describe an app and let Gemini do the rest"
              className="w-full bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none resize-none min-h-[96px] leading-relaxed select-text"
            />

            {/* Inner actions row */}
            <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#1f1f23]">
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => handleStartApp("Implement responsive audio recorder with pitch monitor")}
                  className="p-2 text-slate-500 hover:text-slate-300 rounded-lg hover:bg-[#1c1c1f]"
                  title="Speech-to-text placeholder"
                >
                  <Mic className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStartApp()}
                  className="p-2 text-slate-500 hover:text-slate-300 rounded-lg hover:bg-[#1c1c1f]"
                  title="Attach asset files"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* I'm Feeling Lucky Button */}
              <button
                type="button"
                onClick={() => handleStartApp("A premium SaaS workspace with interactive database analytics")}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#1e1b4b] to-[#111827] border border-indigo-500/20 hover:border-indigo-400/40 text-indigo-300 hover:text-indigo-200 text-xs font-semibold tracking-wide flex items-center gap-2 transition-colors group/btn cursor-pointer shadow-md select-none"
              >
                <Sparkles className="w-3.5 h-3.5 text-indigo-400 group-hover/btn:rotate-12 transition-transform" />
                <span>I'm feeling lucky</span>
              </button>
            </div>
          </div>

          {/* Service Capsules Row */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {suggestions.map((s) => {
              const Icon = s.icon;
              return (
                <button
                  key={s.label}
                  onClick={() => handleStartApp(`Integrate with ${s.label} to build custom workspaces`)}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#131314] hover:bg-[#1c1c1f] border border-[#202024] hover:border-[#2a2a30] text-xs text-slate-300 hover:text-white transition-colors cursor-pointer select-none"
                >
                  <Icon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                  <span>{s.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Discover & Remix Gallery App List */}
        <div className="pt-8 space-y-4 text-left">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-medium text-sm text-slate-300 tracking-wider uppercase flex items-center gap-2">
              <Compass className="w-4 h-4 text-indigo-400" />
              <span>Discover and remix app ideas</span>
            </h3>
            <button
              onClick={() => navigate('/projects')}
              className="text-xs text-indigo-400 hover:text-indigo-300 hover:underline flex items-center gap-1 font-medium transition-colors cursor-pointer"
            >
              <span>Browse the app gallery</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {galleryApps.map((app) => (
              <div
                key={app.title}
                onClick={() => handleStartApp(app.prompt)}
                className="bg-[#131314]/80 hover:bg-[#131314] border border-[#202024] hover:border-indigo-500/30 p-5 rounded-2xl flex flex-col justify-between h-[160px] cursor-pointer transition-all hover:scale-[1.01] active:scale-[0.99] group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="font-semibold text-slate-200 text-xs font-display group-hover:text-white">
                      {app.title}
                    </h4>
                    <span className="text-[9px] font-mono font-bold text-indigo-400 bg-indigo-950/40 px-2 py-0.5 rounded border border-indigo-900/30">
                      {app.tags[0]}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-3">
                    {app.description}
                  </p>
                </div>

                <div className="flex items-center justify-end text-[10px] text-indigo-400 font-bold tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity gap-1 mt-2">
                  <span>Remix</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
