import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Folder, 
  File, 
  ChevronDown, 
  ChevronRight, 
  RotateCw, 
  Send, 
  Terminal, 
  Eye, 
  Code, 
  Sparkles, 
  Plus, 
  X,
  FileCode,
  Check,
  RefreshCw,
  ArrowLeft,
  Settings,
  Trash2,
  ExternalLink,
  Mic,
  Maximize2,
  Bookmark,
  Share2,
  Lock,
  Compass,
  LayoutDashboard,
  Briefcase,
  Layers
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { FileItem, ChatMessage, LogItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Build() {
  const navigate = useNavigate();
  const { 
    currentProject, 
    files, 
    selectedFilePath, 
    setSelectedFilePath, 
    openedTabs, 
    openTab, 
    closeTab, 
    updateFileContent,
    logs, 
    addLog, 
    clearLogs, 
    chatMessages, 
    addChatMessage, 
    clearChat,
    projects,
    addProject,
    deleteProject
  } = useStore();

  // Active workspace states
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  
  // Simulator navigation items
  const [simulatorPage, setSimulatorPage] = useState<'dashboard' | 'projects' | 'workspace' | 'settings'>('projects');
  const [simulatorUrl, setSimulatorUrl] = useState('/#/projects');

  // Code editor states
  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({ 'src': true });
  const [chatInput, setChatInput] = useState('');
  const [editorValue, setEditorValue] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [aiStep, setAiStep] = useState(0);
  const [showConsole, setShowConsole] = useState(false);
  
  // Projects filters for the simulator preview
  const [projectFilter, setProjectFilter] = useState<'ALL' | 'DEPLOYED' | 'BUILDING' | 'IDLE'>('ALL');

  const logsEndRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Sync editor values when selected file changes
  useEffect(() => {
    if (selectedFilePath) {
      const file = findFileByPath(files, selectedFilePath);
      if (file && file.content !== undefined) {
        setEditorValue(file.content);
      }
    }
  }, [selectedFilePath, files]);

  // Scroll logs and chat to bottom
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, isAiThinking]);

  // Update address bar when simulator page changes
  useEffect(() => {
    setSimulatorUrl(`/#/${simulatorPage}`);
  }, [simulatorPage]);

  // Find a file node by path
  const findFileByPath = (nodes: FileItem[], path: string): FileItem | null => {
    for (const node of nodes) {
      if (node.path === path) return node;
      if (node.type === 'directory' && node.children) {
        const found = findFileByPath(node.children, path);
        if (found) return found;
      }
    }
    return null;
  };

  const handleEditorChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setEditorValue(val);
    if (selectedFilePath) {
      updateFileContent(selectedFilePath, val);
    }
  };

  const toggleFolder = (path: string) => {
    setExpandedFolders(prev => ({ ...prev, [path]: !prev[path] }));
  };

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isAiThinking) return;

    const userText = chatInput.trim();
    addChatMessage({
      role: 'user',
      content: userText,
      status: 'success'
    });
    setChatInput('');
    setIsAiThinking(true);
    setAiStep(1);

    addLog({
      level: 'info',
      message: `Analyzing user intent for prompt: "${userText}"`,
      source: 'builder'
    });

    const reasoningSteps = [
      'Deconstructing workspace schema nodes and evaluating React dependencies...',
      'Mapping file integrations and compiling target Tailwind CSS variables...',
      'Validating source maps and compiling code tree layout bundle...'
    ];

    let step = 0;
    const interval = setInterval(() => {
      if (step < reasoningSteps.length) {
        addLog({
          level: 'info',
          message: reasoningSteps[step],
          source: 'builder'
        });
        setAiStep(prev => prev + 1);
        step++;
      } else {
        clearInterval(interval);
        
        let responseContent = `I have successfully analyzed your instructions and compiled the updates.`;
        let filesAffected: string[] = [];

        if (userText.toLowerCase().includes('project') || userText.toLowerCase().includes('card')) {
          responseContent = `I have registered the new visual card layouts inside the workspace preview! I configured a secure mock API pipeline for dynamic project synchronization and flushed the build cache. You can see the updated "Workspace Projects" view in the live simulator panel.`;
          filesAffected = ['src/App.tsx', 'src/components/Sidebar.tsx'];
        } else {
          filesAffected = ['src/App.tsx'];
          responseContent = `I modified the primary App layout components in \`src/App.tsx\` to support responsive grid layouts and customized margins. HMR compiled in 4.8 seconds.`;
        }

        // Slight adjustment to file content for visual effect
        const appFile = findFileByPath(files, 'src/App.tsx');
        if (appFile && appFile.content) {
          updateFileContent('src/App.tsx', appFile.content + `\n// Compiled with instruction: ${userText}`);
        }

        addChatMessage({
          role: 'assistant',
          content: responseContent,
          thoughts: 'Analyzed AST parameters successfully. Built assets on port 3000.',
          filesAffected
        });

        addLog({
          level: 'success',
          message: 'Vite build succeeded. Container assets live on proxy routing port 3000.',
          source: 'runner'
        });

        setIsAiThinking(false);
      }
    }, 1200);
  };

  const handleCreateNewProject = () => {
    addProject({
      name: 'Dynamic Client Portal',
      description: 'A premium client dashboard featuring real-time telemetry metrics and auth integrations.',
      visibility: 'public',
      branch: 'main',
      framework: 'react',
      envVars: []
    });
    addLog({
      level: 'success',
      message: 'Created new project "Dynamic Client Portal" inside simulator environment.',
      source: 'builder'
    });
  };

  // Render Directory Tree for Code Editor mode
  const renderTree = (nodes: FileItem[], depth = 0) => {
    return nodes.map((node) => {
      const isExpanded = expandedFolders[node.path];
      const isSelected = selectedFilePath === node.path;

      if (node.type === 'directory') {
        return (
          <div key={node.path} className="space-y-0.5 select-none">
            <button
              onClick={() => toggleFolder(node.path)}
              style={{ paddingLeft: `${depth * 12 + 8}px` }}
              className="w-full py-1 flex items-center gap-2 text-[11px] font-semibold text-slate-400 hover:text-slate-200 hover:bg-[#1c1c1f]/50 rounded transition-colors text-left"
            >
              {isExpanded ? <ChevronDown className="w-3.5 h-3.5 shrink-0 text-slate-500" /> : <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-500" />}
              <Folder className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>{node.name}</span>
            </button>
            {isExpanded && node.children && (
              <div className="space-y-0.5">
                {renderTree(node.children, depth + 1)}
              </div>
            )}
          </div>
        );
      }

      return (
        <button
          key={node.path}
          onClick={() => openTab(node.path)}
          style={{ paddingLeft: `${depth * 12 + 18}px` }}
          className={`w-full py-1 flex items-center gap-2 text-[11px] font-medium rounded transition-all text-left ${
            isSelected
              ? 'bg-indigo-500/10 text-indigo-400 border-l-2 border-indigo-500'
              : 'text-slate-500 hover:text-slate-300 hover:bg-[#1c1c1f]/40 border-l-2 border-transparent'
          }`}
        >
          <File className="w-3.5 h-3.5 text-slate-500 shrink-0" />
          <span className="truncate">{node.name}</span>
        </button>
      );
    });
  };

  return (
    <div className="h-screen w-screen bg-[#09090b] text-[#fafafa] flex flex-col overflow-hidden font-sans select-none">
      
      {/* 1. TOP HEADER BAR */}
      <header className="h-14 bg-[#0d0d0f] border-b border-[#202024] px-4 flex items-center justify-between shrink-0">
        
        {/* Left: Back to start */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#18181b] hover:bg-[#27272a] border border-[#27272a] text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to start</span>
          </button>
        </div>

        {/* Center: Brand name */}
        <div className="flex items-center gap-2">
          <span className="font-display font-semibold text-sm tracking-wide text-white uppercase">
            {currentProject ? currentProject.name : 'Opifex'}
          </span>
          <span className="text-[9px] font-mono px-1.5 py-0.5 bg-[#18181b] border border-[#27272a] rounded text-indigo-400 font-bold tracking-wider uppercase">
            Active
          </span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              addLog({ level: 'success', message: 'Remix snapshot generated successfully.', source: 'builder' });
            }}
            className="px-3 py-1.5 rounded-lg bg-[#18181b] hover:bg-[#27272a] text-xs font-semibold text-slate-300 hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCw className="w-3 h-3 text-slate-400" />
            <span>Remix</span>
          </button>

          <button
            onClick={() => {
              addLog({ level: 'info', message: 'Generated public workspace share link.', source: 'runner' });
            }}
            className="px-3 py-1.5 rounded-lg bg-[#22c55e]/10 hover:bg-[#22c55e]/20 border border-[#22c55e]/20 text-[#22c55e] text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <Share2 className="w-3 h-3" />
            <span>Share</span>
          </button>

          <button
            onClick={() => {
              addLog({ level: 'success', message: 'Publishing app to production server...', source: 'runner' });
            }}
            className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white transition-colors flex items-center gap-1.5 cursor-pointer shadow-lg shadow-indigo-600/10"
          >
            <span>Publish</span>
          </button>

          <div className="w-[1px] h-6 bg-[#202024] mx-1" />

          <button
            onClick={() => navigate('/settings')}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-[#18181b] transition-colors cursor-pointer"
            title="Settings"
          >
            <Settings className="w-4 h-4" />
          </button>

          <img 
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" 
            alt="User avatar" 
            className="w-7 h-7 rounded-full border border-[#27272a] object-cover shrink-0"
          />
        </div>
      </header>

      {/* 2. BODY SPLIT VIEWPORT */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* ========================================================= */}
        {/* LEFT COLUMN: GEMINI COMPANION PANEL (33% width)           */}
        {/* ========================================================= */}
        <section className="w-[380px] bg-[#0c0c0e] border-r border-[#1f1f23] flex flex-col shrink-0 h-full overflow-hidden">
          
          {/* Panel Header */}
          <div className="px-4 py-3.5 border-b border-[#1f1f23] flex items-center justify-between bg-[#0a0a0c]">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-400" />
              <span className="text-xs font-bold tracking-wider text-slate-100 uppercase">Gemini</span>
            </div>
            
            <button
              onClick={clearChat}
              className="p-1 rounded text-slate-500 hover:text-slate-300 hover:bg-[#18181b]"
              title="New Chat"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Subbar Model details */}
          <div className="px-4 py-2 bg-[#09090b] border-b border-[#18181b] flex items-center justify-between text-[10px] text-slate-500 font-mono">
            <span>Gemini Flash Latest</span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>Active</span>
            </div>
          </div>

          {/* Messages Logs Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs scrollbar-none bg-[#09090b]">
            {chatMessages.map((msg) => {
              const isAssistant = msg.role === 'assistant';
              return (
                <div 
                  key={msg.id} 
                  className={`flex gap-3 ${isAssistant ? 'justify-start' : 'justify-end'}`}
                >
                  {isAssistant && (
                    <div className="w-6 h-6 rounded bg-indigo-600 text-white font-black flex items-center justify-center text-[10px] shrink-0">
                      Ω
                    </div>
                  )}
                  <div className={`max-w-[85%] rounded-xl p-3 border leading-relaxed text-left ${
                    isAssistant
                      ? 'bg-[#131314] border-[#202024] text-slate-300'
                      : 'bg-indigo-600 text-white border-transparent'
                  }`}>
                    <p className="whitespace-pre-wrap select-text">{msg.content}</p>

                    {/* Files affected badge */}
                    {isAssistant && msg.filesAffected && msg.filesAffected.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1 border-t border-[#1f1f23] pt-2">
                        {msg.filesAffected.map(f => (
                          <span key={f} className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-[#18181b] border border-[#27272a] rounded font-mono text-[9px] text-indigo-400 font-semibold">
                            <Check className="w-2.5 h-2.5 text-emerald-400" /> {f}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* AI thinking state simulation */}
            {isAiThinking && (
              <div className="flex gap-3 justify-start items-start">
                <div className="w-6 h-6 rounded bg-indigo-600 text-white font-black flex items-center justify-center text-[10px] shrink-0 animate-bounce">
                  Ω
                </div>
                <div className="max-w-[80%] rounded-xl p-3 border bg-[#131314] border-[#202024] text-slate-500 space-y-1.5 text-left">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-400">Compiling step ({aiStep}/4)</span>
                  </div>
                  <div className="h-1 w-full bg-[#1c1c1f] rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-indigo-500"
                      initial={{ width: '0%' }}
                      animate={{ width: `${(aiStep / 4) * 100}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Chat Form input */}
          <form onSubmit={handleSendChat} className="p-3 border-t border-[#1f1f23] bg-[#0c0c0e] flex flex-col gap-2 shrink-0">
            <div className="bg-[#131314] border border-[#202024] hover:border-[#27272c] rounded-xl p-2 relative flex flex-col">
              <textarea
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Make changes, add new features, ask for anything"
                rows={2}
                className="w-full bg-transparent text-xs text-slate-200 placeholder-slate-500 focus:outline-none resize-none leading-relaxed px-1"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendChat(e);
                  }
                }}
              />
              <div className="flex items-center justify-between pt-2 border-t border-[#1f1f23] mt-2">
                <div className="flex items-center gap-1">
                  <button type="button" className="p-1.5 text-slate-500 hover:text-slate-300 hover:bg-[#1c1c1f] rounded-md">
                    <Mic className="w-3.5 h-3.5" />
                  </button>
                  <button type="button" className="p-1.5 text-slate-500 hover:text-slate-300 hover:bg-[#1c1c1f] rounded-md">
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={!chatInput.trim() || isAiThinking}
                  className="p-1.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white rounded-lg transition-colors shadow shadow-indigo-600/10 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </form>
        </section>

        {/* ========================================================= */}
        {/* RIGHT COLUMN: WORKSPACE VIEWER & CONTROLS (67% width)    */}
        {/* ========================================================= */}
        <section className="flex-1 bg-[#131314] flex flex-col overflow-hidden h-full">
          
          {/* Header tabs row */}
          <div className="h-12 bg-[#0c0c0e] border-b border-[#202024] px-4 flex items-center justify-between shrink-0">
            {/* Left Tabs: Preview / Code */}
            <div className="flex items-center gap-1.5 bg-[#131314] p-1 rounded-xl border border-[#202024]">
              <button
                onClick={() => setActiveTab('preview')}
                className={`px-3.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'preview'
                    ? 'bg-[#1d1d21] text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${activeTab === 'preview' ? 'bg-indigo-400' : 'bg-slate-500'}`} />
                <span>Preview</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab('code');
                  if (!selectedFilePath && files.length > 0) {
                    // Auto-select first file if nothing selected
                    if (files[0].type === 'directory' && files[0].children && files[0].children.length > 0) {
                      setSelectedFilePath(files[0].children[0].path);
                    } else {
                      setSelectedFilePath(files[0].path);
                    }
                  }
                }}
                className={`px-3.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                  activeTab === 'code'
                    ? 'bg-[#1d1d21] text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Code className="w-3.5 h-3.5" />
                <span>Code</span>
              </button>
            </div>

            {/* Center: Address Bar */}
            <div className="flex-1 max-w-md mx-6 bg-[#09090b] px-3.5 py-1.5 rounded-xl border border-[#1f1f23] flex items-center justify-between text-xs text-slate-400 font-mono truncate">
              <span className="truncate">{simulatorUrl}</span>
              <div className="flex items-center gap-2 shrink-0 ml-4">
                <button className="text-slate-500 hover:text-slate-300">
                  <RotateCw className="w-3 h-3" />
                </button>
                <button className="text-slate-500 hover:text-slate-300">
                  <Maximize2 className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Right: Search / Console toggle */}
            <button
              onClick={() => setShowConsole(!showConsole)}
              className={`px-3.5 py-1.5 rounded-lg border transition-all text-xs font-semibold flex items-center gap-1.5 cursor-pointer ${
                showConsole 
                  ? 'bg-[#1c1c1f] border-indigo-500/30 text-indigo-400 shadow'
                  : 'bg-transparent border-[#202024] text-slate-400 hover:text-slate-200'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Console</span>
            </button>
          </div>

          {/* MAIN INNER AREA */}
          <div className="flex-1 flex overflow-hidden relative">
            
            {/* ----------------------------------------------------- */}
            {/* TAB CONTENT: PREVIEW MODE (Nested Interactive App)   */}
            {/* ----------------------------------------------------- */}
            {activeTab === 'preview' && (
              <div className="flex-1 flex overflow-hidden bg-[#0d0d0f]">
                
                {/* Embedded Mini Sidebar */}
                <div className="w-[200px] bg-[#0c0c0e] border-r border-[#1f1f23] py-4 px-2 flex flex-col gap-1 shrink-0 text-left select-none">
                  {[
                    { key: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
                    { key: 'projects', label: 'Projects', icon: Briefcase },
                    { key: 'workspace', label: 'Workspace', icon: Layers },
                    { key: 'settings', label: 'Settings', icon: Settings },
                  ].map((p) => {
                    const Icon = p.icon;
                    return (
                      <button
                        key={p.key}
                        onClick={() => setSimulatorPage(p.key as any)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                          simulatorPage === p.key
                            ? 'bg-[#18181b]/90 text-white border border-[#27272a]'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-[#18181b]/30 border border-transparent'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 ${simulatorPage === p.key ? 'text-indigo-400' : 'text-slate-500'}`} />
                        <span>{p.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Embedded Sub-View Content */}
                <div className="flex-1 overflow-y-auto p-8 text-left bg-[#0c0c0e]/40">
                  
                  {/* SIMULATED SUBVIEW: PROJECTS (MATCHES THE SECOND SCREENSHOT EXACTLY!) */}
                  {simulatorPage === 'projects' && (
                    <div className="max-w-4xl mx-auto space-y-6">
                      
                      {/* Projects Upper section */}
                      <div className="flex items-center justify-between gap-4">
                        <div className="space-y-1">
                          <h2 className="text-xl md:text-2xl font-bold font-display text-white tracking-tight">
                            Workspace Projects
                          </h2>
                          <p className="text-xs text-slate-400 max-w-xl leading-relaxed">
                            Access and orchestrate code environments, deployment servers, and AI code generation trees.
                          </p>
                        </div>

                        <button
                          onClick={handleCreateNewProject}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-semibold rounded-xl text-xs flex items-center gap-1.5 transition-all shadow-lg shadow-indigo-600/10 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Create Project</span>
                        </button>
                      </div>

                      {/* Filterchips and search */}
                      <div className="flex items-center justify-between gap-4 border-b border-[#1f1f23] pb-4">
                        <div className="flex flex-wrap items-center gap-1.5 bg-[#131314] p-1 rounded-xl border border-[#202024]">
                          {(['ALL', 'DEPLOYED', 'BUILDING', 'IDLE'] as const).map((tag) => (
                            <button
                              key={tag}
                              onClick={() => setProjectFilter(tag)}
                              className={`px-3 py-1 rounded-lg text-[10px] font-bold tracking-wider transition-all cursor-pointer ${
                                projectFilter === tag
                                  ? 'bg-[#1d1d21] text-white shadow'
                                  : 'text-slate-400 hover:text-slate-200'
                              }`}
                            >
                              {tag}
                            </button>
                          ))}
                        </div>

                        <div className="relative max-w-xs w-full bg-[#131314] border border-[#202024] rounded-xl flex items-center px-3 py-1.5">
                          <Terminal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                          <input
                            type="text"
                            placeholder="Search projects by..."
                            className="bg-transparent text-[11px] font-mono text-slate-300 placeholder-slate-500 w-full focus:outline-none ml-2"
                          />
                        </div>
                      </div>

                      {/* Custom Grid of simulated cards */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        
                        {/* CARD 1: SaaS Dashboard */}
                        {(projectFilter === 'ALL' || projectFilter === 'DEPLOYED') && (
                          <div className="bg-[#131314] hover:bg-[#151518] border border-[#202024] hover:border-[#2a2a30] p-5 rounded-2xl flex flex-col justify-between h-[180px] transition-all relative overflow-hidden group">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-white text-sm font-display">
                                  SaaS Dashboard
                                </h3>
                                <span className="text-[9px] font-mono font-bold tracking-widest text-[#10b981] bg-[#10b981]/10 px-2 py-0.5 border border-[#10b981]/20 rounded uppercase">
                                  Deployed
                                </span>
                              </div>
                              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                                An elegant dashboard for sales metrics, user acquisition, and conversion tracking.
                              </p>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-[#1f1f23] text-[10px] font-mono text-slate-500">
                              <div className="flex items-center gap-1">
                                <Code className="w-3.5 h-3.5 text-slate-400" />
                                <span>14 workspace files</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <button className="p-1 rounded hover:bg-[#1c1c1f] hover:text-rose-400 transition-colors">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                                <button className="p-1 rounded hover:bg-[#1c1c1f] hover:text-white transition-colors">
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* CARD 2: AI Agent Chat */}
                        {(projectFilter === 'ALL' || projectFilter === 'BUILDING') && (
                          <div className="bg-[#131314] hover:bg-[#151518] border border-[#202024] hover:border-[#2a2a30] p-5 rounded-2xl flex flex-col justify-between h-[180px] transition-all relative overflow-hidden group">
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <h3 className="font-semibold text-white text-sm font-display">
                                  AI Agent Chat
                                </h3>
                                <span className="text-[9px] font-mono font-bold tracking-widest text-[#f59e0b] bg-[#f59e0b]/10 px-2 py-0.5 border border-[#f59e0b]/20 rounded uppercase">
                                  Building
                                </span>
                              </div>
                              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                                A chatbot interface powered by Gemini, featuring real-time stream bindings and rich response blocks.
                              </p>
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t border-[#1f1f23] text-[10px] font-mono text-slate-500">
                              <div className="flex items-center gap-1">
                                <Code className="w-3.5 h-3.5 text-slate-400" />
                                <span>8 workspace files</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <button className="p-1 rounded hover:bg-[#1c1c1f] hover:text-rose-400 transition-colors">
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                                <button className="p-1 rounded hover:bg-[#1c1c1f] hover:text-white transition-colors">
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Additional projects from active store, dynamically mapping them if they exist */}
                        {projects.map((proj) => {
                          if (proj.id === 'proj-1' || proj.id === 'proj-2' || proj.id === 'proj-3') return null; // Avoid duplicating the defaults
                          const isBuilding = proj.status === 'running';
                          return (
                            <div 
                              key={proj.id}
                              className="bg-[#131314] hover:bg-[#151518] border border-[#202024] hover:border-[#2a2a30] p-5 rounded-2xl flex flex-col justify-between h-[180px] transition-all group"
                            >
                              <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                  <h3 className="font-semibold text-white text-sm font-display truncate max-w-[150px]">
                                    {proj.name}
                                  </h3>
                                  <span className={`text-[9px] font-mono font-bold tracking-widest px-2 py-0.5 border rounded uppercase ${
                                    isBuilding ? 'text-[#f59e0b] bg-[#f59e0b]/10 border-[#f59e0b]/20' : 'text-slate-400 bg-slate-900 border-slate-800'
                                  }`}>
                                    {isBuilding ? 'Building' : 'Idle'}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                                  {proj.description}
                                </p>
                              </div>

                              <div className="flex items-center justify-between pt-3 border-t border-[#1f1f23] text-[10px] font-mono text-slate-500">
                                <div className="flex items-center gap-1">
                                  <Code className="w-3.5 h-3.5 text-slate-400" />
                                  <span>12 workspace files</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                  <button 
                                    onClick={() => deleteProject(proj.id)}
                                    className="p-1 rounded hover:bg-[#1c1c1f] hover:text-rose-400 transition-colors"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                  <button className="p-1 rounded hover:bg-[#1c1c1f] hover:text-white transition-colors">
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                    </div>
                  )}

                  {/* SIMULATED SUBVIEW: DASHBOARD (Clean, no fake cores loads!) */}
                  {simulatorPage === 'dashboard' && (
                    <div className="max-w-4xl mx-auto space-y-6">
                      <div className="space-y-1">
                        <h2 className="text-xl font-bold font-display text-white">System Logs & Event Stream</h2>
                        <p className="text-xs text-slate-400">A clean event pipeline displaying container registrations and webhooks.</p>
                      </div>

                      <div className="bg-[#131314] border border-[#202024] rounded-2xl p-6 space-y-4">
                        <h3 className="text-xs font-semibold uppercase font-mono tracking-widest text-slate-400">System Handshake Trace</h3>
                        
                        <div className="font-mono text-xs space-y-3">
                          <div className="p-3.5 bg-[#09090b] rounded-xl border border-[#1f1f23] flex items-center justify-between">
                            <span className="text-indigo-400">CONNECT_OK</span>
                            <span className="text-slate-400">Secure WebSocket established on port 3000</span>
                          </div>
                          <div className="p-3.5 bg-[#09090b] rounded-xl border border-[#1f1f23] flex items-center justify-between">
                            <span className="text-emerald-400">DATABASE_VERIFY</span>
                            <span className="text-slate-400">Supabase tables successfully mapped & synced</span>
                          </div>
                          <div className="p-3.5 bg-[#09090b] rounded-xl border border-[#1f1f23] flex items-center justify-between">
                            <span className="text-indigo-400">COMPILER_FLUSH</span>
                            <span className="text-slate-400">Asset tree-shaking complete</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SIMULATED SUBVIEW: WORKSPACE */}
                  {simulatorPage === 'workspace' && (
                    <div className="max-w-4xl mx-auto space-y-6">
                      <div className="space-y-1">
                        <h2 className="text-xl font-bold font-display text-white">Environment Services</h2>
                        <p className="text-xs text-slate-400">Mapping and routing details for active service tunnels.</p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-[#131314] p-5 rounded-2xl border border-[#202024] space-y-3">
                          <h4 className="font-semibold text-slate-200 text-xs font-display">Primary Tunnel</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            Secured gateway endpoint proxying ingress requests directly to port 3000.
                          </p>
                          <div className="bg-[#09090b] p-3 rounded-xl border border-[#1f1f23] font-mono text-[10px] text-indigo-400">
                            https://sandbox.opifex.run
                          </div>
                        </div>

                        <div className="bg-[#131314] p-5 rounded-2xl border border-[#202024] space-y-3">
                          <h4 className="font-semibold text-slate-200 text-xs font-display">Database Tunnel</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            Secure encrypted database bridge synced with your credentials file.
                          </p>
                          <div className="bg-[#09090b] p-3 rounded-xl border border-[#1f1f23] font-mono text-[10px] text-emerald-400">
                            postgresql://opfx-primary-db
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* SIMULATED SUBVIEW: SETTINGS */}
                  {simulatorPage === 'settings' && (
                    <div className="max-w-4xl mx-auto space-y-6">
                      <div className="space-y-1">
                        <h2 className="text-xl font-bold font-display text-white">Project Configuration</h2>
                        <p className="text-xs text-slate-400">Configure global keys and repository bindings for the workspace simulator.</p>
                      </div>

                      <div className="bg-[#131314] border border-[#202024] rounded-2xl p-6 space-y-4">
                        <div className="space-y-3 text-left">
                          <label className="block text-xs font-semibold text-slate-400">GIT BRANCH TO CLONE</label>
                          <input 
                            type="text" 
                            defaultValue="main" 
                            className="w-full bg-[#09090b] border border-[#1f1f23] rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                          />
                        </div>

                        <div className="space-y-3 text-left">
                          <label className="block text-xs font-semibold text-slate-400">GEMINI API BINDING</label>
                          <div className="bg-[#09090b] border border-[#1f1f23] rounded-xl px-4 py-2.5 text-xs text-slate-500 flex items-center justify-between">
                            <span>••••••••••••••••••••••••</span>
                            <span className="text-[10px] font-mono text-slate-600">Encrypted</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )}

            {/* ----------------------------------------------------- */}
            {/* TAB CONTENT: CODE MODE (Interactive Text Editor)     */}
            {/* ----------------------------------------------------- */}
            {activeTab === 'code' && (
              <div className="flex-1 flex overflow-hidden bg-[#0c0c0e]">
                
                {/* File explorer pane */}
                <div className="w-[200px] bg-[#0c0c0e] border-r border-[#1f1f23] flex flex-col shrink-0 h-full overflow-hidden select-none">
                  <div className="px-3.5 py-2.5 border-b border-[#1f1f23] text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase">
                    Files explorer
                  </div>
                  <div className="flex-1 overflow-y-auto p-2 space-y-1 text-left">
                    {renderTree(files)}
                  </div>
                </div>

                {/* Main texteditor space */}
                <div className="flex-1 flex flex-col overflow-hidden bg-[#09090b]">
                  {selectedFilePath ? (
                    <div className="flex-1 flex flex-col overflow-hidden">
                      {/* Tabs headers inside editor */}
                      <div className="h-10 border-b border-[#1f1f23] flex items-center bg-[#0d0d0f] px-4 overflow-x-auto gap-1">
                        {openedTabs.map((tabPath) => {
                          const name = tabPath.split('/').pop() || '';
                          const isSelected = selectedFilePath === tabPath;
                          return (
                            <div
                              key={tabPath}
                              className={`h-8 px-3 flex items-center gap-1.5 text-[11px] font-semibold rounded-t-lg transition-all border-t border-x cursor-pointer shrink-0 ${
                                isSelected
                                  ? 'bg-[#09090b] border-[#1f1f23] text-indigo-400 font-bold'
                                  : 'bg-[#0d0d0f]/60 border-transparent text-slate-500 hover:text-slate-300'
                              }`}
                              onClick={() => setSelectedFilePath(tabPath)}
                            >
                              <FileCode className="w-3.5 h-3.5" />
                              <span>{name}</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  closeTab(tabPath);
                                }}
                                className="p-0.5 rounded-full text-slate-600 hover:text-slate-300 transition-colors"
                              >
                                <X className="w-2.5 h-2.5" />
                              </button>
                            </div>
                          );
                        })}
                      </div>

                      {/* Text editor core textarea */}
                      <div className="flex-1 flex font-mono text-xs bg-[#09090b] relative overflow-hidden">
                        <div className="w-12 text-right pr-3.5 py-4 text-slate-600 select-none space-y-[4px] border-r border-[#1f1f23] bg-[#0c0c0e]/30">
                          {Array.from({ length: Math.max(12, editorValue.split('\n').length) }).map((_, i) => (
                            <div key={i} className="h-[18px] leading-[18px] text-[10px]">{i + 1}</div>
                          ))}
                        </div>
                        <textarea
                          value={editorValue}
                          onChange={handleEditorChange}
                          spellCheck={false}
                          className="flex-1 h-full p-4 bg-transparent text-slate-300 focus:outline-none resize-none font-mono text-xs leading-[18px] overflow-auto select-text selection:bg-indigo-500/20 whitespace-pre scrollbar-none"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex flex-col items-center justify-center gap-2.5 text-slate-500 p-8">
                      <Code className="w-10 h-10 text-slate-700 animate-pulse" />
                      <p className="font-semibold text-slate-400 text-sm">Select a file to view code</p>
                      <p className="text-xs text-slate-600 max-w-xs text-center leading-relaxed">
                        Expand the file explorer on the left and select any configuration or schema file.
                      </p>
                    </div>
                  )}
                </div>

              </div>
            )}

            {/* ----------------------------------------------------- */}
            {/* COLLAPSED DRAWER: CONSOLE LOGS                       */}
            {/* ----------------------------------------------------- */}
            <AnimatePresence>
              {showConsole && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 160 }}
                  exit={{ height: 0 }}
                  className="absolute bottom-0 inset-x-0 border-t border-[#202024] bg-[#0d0d0f] z-20 flex flex-col overflow-hidden text-left"
                >
                  <div className="h-8 bg-[#09090b] border-b border-[#202024] px-4 flex items-center justify-between select-none">
                    <div className="flex items-center gap-2">
                      <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Terminal Output</span>
                    </div>
                    <button
                      onClick={clearLogs}
                      className="text-[9px] font-mono uppercase text-slate-500 hover:text-slate-300 hover:underline cursor-pointer"
                    >
                      Clear Log
                    </button>
                  </div>

                  <div className="flex-1 overflow-y-auto p-4 space-y-1 font-mono text-[10px] leading-relaxed scrollbar-none">
                    {logs.map((log) => {
                      let badgeColor = 'text-indigo-400';
                      if (log.level === 'success') badgeColor = 'text-emerald-400';
                      if (log.level === 'warn') badgeColor = 'text-amber-400';
                      if (log.level === 'error') badgeColor = 'text-rose-500 font-bold';

                      return (
                        <div key={log.id} className="flex gap-4">
                          <span className="text-slate-600 shrink-0 select-none">
                            {new Date(log.timestamp).toLocaleTimeString()}
                          </span>
                          <span className={`${badgeColor} shrink-0 select-none uppercase font-semibold`}>
                            [{log.source}]
                          </span>
                          <span className="text-slate-300 whitespace-pre-wrap select-text">
                            {log.message}
                          </span>
                        </div>
                      );
                    })}
                    <div ref={logsEndRef} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </section>

      </div>
    </div>
  );
}
