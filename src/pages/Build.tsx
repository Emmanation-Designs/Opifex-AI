import React, { useState, useEffect, useRef } from 'react';
import { 
  Folder, 
  File, 
  ChevronDown, 
  ChevronRight, 
  Play, 
  Square, 
  RotateCw, 
  Send, 
  Terminal, 
  Eye, 
  Code, 
  Monitor, 
  Smartphone, 
  Tablet, 
  Sparkles, 
  Plus, 
  X,
  FileCode,
  Check,
  Cpu,
  RefreshCw,
  Info,
  ServerCrash
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { FileItem, ChatMessage, LogItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Build() {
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
    clearChat 
  } = useStore();

  const [expandedFolders, setExpandedFolders] = useState<Record<string, boolean>>({ 'src': true });
  const [deviceSize, setDeviceSize] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [chatInput, setChatInput] = useState('');
  const [editorValue, setEditorValue] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const [aiStep, setAiStep] = useState(0);
  const [showConsole, setShowConsole] = useState(true);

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
    setAiStep(0);

    // Simulate Step-by-Step Architect Reasoning Chain
    addLog({
      level: 'info',
      message: `Analyzing natural language instruction: "${userText}"`,
      source: 'builder'
    });

    const reasoningSteps = [
      'Deconstructing instruction nodes & checking file alignments...',
      'Mapping updates into src/App.tsx container dependencies...',
      'Synthesizing optimized layout modules & verifying JSX syntax tree...',
      'Re-compiling Vite build configuration and establishing hot module mapping...'
    ];

    let currentStep = 0;
    const interval = setInterval(() => {
      if (currentStep < reasoningSteps.length) {
        addLog({
          level: 'info',
          message: reasoningSteps[currentStep],
          source: 'builder'
        });
        setAiStep(currentStep + 1);
        currentStep++;
      } else {
        clearInterval(interval);
        
        // Dynamic file-altering intelligence mockup
        let responseContent = `I have analyzed your instruction and successfully synchronized the changes with your active container.`;
        let filesAffected: string[] = [];

        if (userText.toLowerCase().includes('pulse') || userText.toLowerCase().includes('button')) {
          const appFile = findFileByPath(files, 'src/App.tsx');
          if (appFile && appFile.content) {
            // update file slightly to show visual simulation
            const updated = appFile.content.replace('Pulses:', 'Pulse Trigger Count:');
            updateFileContent('src/App.tsx', updated);
            filesAffected = ['src/App.tsx'];
            responseContent = `I updated the trigger labels inside \`src/App.tsx\` to **Pulse Trigger Count** to match your context and re-compiled the dev server. View the changes live in the simulator panel!`;
          }
        } else {
          filesAffected = ['src/App.tsx'];
          responseContent = `I have refactored the UI styling hierarchy in \`src/App.tsx\` using responsive negative padding grids to elevate visual layout structure. Standard Vite HMR triggered.`;
        }

        addChatMessage({
          role: 'assistant',
          content: responseContent,
          thoughts: 'Parsed client node modification request. Evaluated syntax tree safely. Initiated hot recompile on port 3000.',
          filesAffected
        });

        addLog({
          level: 'success',
          message: 'Vite HMR update completed. Container bundle optimized successfully.',
          source: 'runner'
        });

        setIsAiThinking(false);
      }
    }, 1500);
  };

  const triggerRebuild = () => {
    addLog({ level: 'info', message: 'Manually triggered container hot reload...', source: 'builder' });
    addLog({ level: 'info', message: 'vite build --sourcemap --mode development', source: 'runner' });
    setTimeout(() => {
      addLog({ level: 'success', message: 'Container synchronized. Local cache populated.', source: 'runner' });
    }, 1000);
  };

  // Render the Directory Tree Recursively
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
              className="w-full py-1.5 flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-900/60 rounded-md transition-colors text-left"
            >
              {isExpanded ? <ChevronDown className="w-3.5 h-3.5 shrink-0" /> : <ChevronRight className="w-3.5 h-3.5 shrink-0" />}
              <Folder className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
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
          className={`w-full py-1.5 flex items-center gap-2 text-xs font-medium rounded-md transition-all text-left ${
            isSelected
              ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-l-2 border-indigo-500'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-900/60 border-l-2 border-transparent'
          }`}
        >
          <File className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <span className="truncate">{node.name}</span>
        </button>
      );
    });
  };

  return (
    <div className="flex h-[calc(100vh-3.5rem)] w-full overflow-hidden bg-slate-100 dark:bg-slate-950 font-sans">
      {/* 1. LEFT PANE: File Tree / Project Navigation */}
      <div className="w-60 bg-white dark:bg-slate-950 border-r border-slate-200 dark:border-slate-900 flex flex-col shrink-0 h-full overflow-hidden">
        {/* Workspace Title Header */}
        <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-900 flex items-center justify-between">
          <div className="space-y-0.5 overflow-hidden">
            <span className="text-[9px] font-mono font-bold text-indigo-500 uppercase tracking-widest block">SANDBOX FS</span>
            <h4 className="font-semibold text-xs text-slate-700 dark:text-slate-300 truncate font-mono">
              {currentProject ? currentProject.name : 'Unknown workspace'}
            </h4>
          </div>
          <button 
            onClick={triggerRebuild}
            className="p-1.5 rounded-md text-slate-400 hover:text-indigo-500 hover:bg-slate-100 dark:hover:bg-slate-900 border border-transparent dark:border-slate-800/80 transition-colors"
            title="Force Workspace Recompile"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Tree Container */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {renderTree(files)}
        </div>

        {/* Static Sandbox Resource panel */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-950/40 text-[10px] font-mono text-slate-500">
          <div className="flex justify-between items-center mb-1">
            <span>RAM BUFFER</span>
            <span className="text-slate-700 dark:text-slate-300 font-bold">48%</span>
          </div>
          <div className="h-1 w-full bg-slate-200 dark:bg-slate-900 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 w-[48%]" />
          </div>
        </div>
      </div>

      {/* 2. CENTER PANE: Active Tabs, Code Editor & Terminal Logs */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden border-r border-slate-200 dark:border-slate-900 bg-white dark:bg-slate-950">
        {/* Row of Tabs */}
        <div className="h-10 bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-900 flex items-center justify-between px-3 overflow-x-auto select-none shrink-0 scrollbar-none">
          <div className="flex items-center gap-1">
            {openedTabs.map((tabPath) => {
              const name = tabPath.split('/').pop() || '';
              const isSelected = selectedFilePath === tabPath;
              return (
                <div
                  key={tabPath}
                  className={`h-8 px-3.5 flex items-center gap-2 text-xs font-semibold rounded-t-lg transition-all border-t border-x cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-900 text-slate-800 dark:text-slate-100 font-bold shadow-sm'
                      : 'bg-slate-100 dark:bg-slate-900/40 border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
                  }`}
                  onClick={() => setSelectedFilePath(tabPath)}
                >
                  <FileCode className={`w-3.5 h-3.5 ${isSelected ? 'text-indigo-500' : 'text-slate-400'}`} />
                  <span>{name}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      closeTab(tabPath);
                    }}
                    className="p-0.5 rounded-full text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:text-slate-700 transition-colors"
                  >
                    <X className="w-2.5 h-2.5" />
                  </button>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => setShowConsole(!showConsole)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-[10px] font-mono tracking-wider font-semibold uppercase border transition-all ${
              showConsole 
                ? 'bg-slate-200 dark:bg-slate-900 border-slate-300/60 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                : 'bg-transparent border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            <Terminal className="w-3 h-3" /> Console Logs
          </button>
        </div>

        {/* Code Editor Space */}
        <div className="flex-1 relative overflow-hidden flex bg-slate-950">
          {selectedFilePath ? (
            <div className="w-full h-full flex font-mono text-xs">
              {/* Fake Gutter Line Numbers */}
              <div className="w-12 bg-slate-950 border-r border-slate-900 text-slate-600 text-right pr-3 select-none py-4 space-y-[4px]">
                {Array.from({ length: Math.max(15, editorValue.split('\n').length) }).map((_, i) => (
                  <div key={i} className="h-[18px] leading-[18px] text-[10px]">{i + 1}</div>
                ))}
              </div>
              {/* Text Area Code Editor */}
              <textarea
                value={editorValue}
                onChange={handleEditorChange}
                spellCheck={false}
                className="flex-1 h-full p-4 bg-slate-950 text-slate-300 focus:outline-none resize-none font-mono text-xs leading-[18px] overflow-auto select-text selection:bg-indigo-500/20 scrollbar-none whitespace-pre"
              />
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center gap-2 text-slate-500 p-8">
              <Code className="w-10 h-10 text-slate-700 animate-pulse" />
              <p className="font-semibold">Select a file to begin hacking</p>
              <p className="text-xs text-slate-600 max-w-xs">
                Toggle directories in the left panel to load their target content inside the active visual compiler.
              </p>
            </div>
          )}
        </div>

        {/* 2.2 Terminal Console Logs (Collapsible drawer) */}
        <AnimatePresence>
          {showConsole && (
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: 180 }}
              exit={{ height: 0 }}
              className="border-t border-slate-200 dark:border-slate-900 bg-slate-950 shrink-0 flex flex-col overflow-hidden"
            >
              <div className="h-8 bg-slate-900 border-b border-slate-950 px-4 flex items-center justify-between shrink-0 select-none">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">Sandbox Container STDOUT</span>
                </div>
                <button
                  onClick={clearLogs}
                  className="text-[9px] font-mono uppercase font-bold text-slate-500 hover:text-slate-300 hover:underline"
                >
                  Flush stdout
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-1.5 font-mono text-[10px] leading-relaxed scrollbar-none">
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

      {/* 3. RIGHT PANE: Simulator Preview & AI Architect Chat */}
      <div className="w-96 flex flex-col shrink-0 h-full overflow-hidden bg-slate-50 dark:bg-slate-950">
        {/* 3.1 Live Sandbox Simulator Preview mockup */}
        <div className="flex-1 flex flex-col overflow-hidden border-b border-slate-200 dark:border-slate-900 bg-slate-100/40 dark:bg-slate-950/40">
          <div className="h-10 bg-white dark:bg-slate-950 px-3 border-b border-slate-200 dark:border-slate-900 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-indigo-500" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Live Simulator</span>
            </div>

            {/* Simulated Device Controls */}
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-900 p-0.5 rounded-lg">
              <button 
                onClick={() => setDeviceSize('desktop')}
                className={`p-1 rounded ${deviceSize === 'desktop' ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                title="Desktop"
              >
                <Monitor className="w-3 h-3" />
              </button>
              <button 
                onClick={() => setDeviceSize('tablet')}
                className={`p-1 rounded ${deviceSize === 'tablet' ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                title="Tablet"
              >
                <Tablet className="w-3 h-3" />
              </button>
              <button 
                onClick={() => setDeviceSize('mobile')}
                className={`p-1 rounded ${deviceSize === 'mobile' ? 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100' : 'text-slate-400 hover:text-slate-600'}`}
                title="Mobile"
              >
                <Smartphone className="w-3 h-3" />
              </button>
            </div>
          </div>

          {/* Browser simulator window */}
          <div className="flex-1 p-4 flex items-center justify-center overflow-auto bg-slate-100 dark:bg-slate-900/20">
            <div 
              className={`bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800/80 overflow-hidden flex flex-col h-full transition-all duration-300 ${
                deviceSize === 'desktop' ? 'w-full' : deviceSize === 'tablet' ? 'w-80' : 'w-56'
              }`}
            >
              {/* Browser Header address bar */}
              <div className="h-8 bg-slate-100 dark:bg-slate-900/60 px-3 border-b border-slate-200 dark:border-slate-800/40 flex items-center gap-2 shrink-0 select-none">
                <div className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-rose-400/80" />
                  <span className="w-2 h-2 rounded-full bg-amber-400/80" />
                  <span className="w-2 h-2 rounded-full bg-emerald-400/80" />
                </div>
                <div className="flex-1 mx-4 bg-white dark:bg-slate-950 px-3 py-0.5 rounded-md border border-slate-200 dark:border-slate-800/40 flex items-center justify-between text-[10px] text-slate-400 truncate font-mono">
                  <span>{currentProject ? currentProject.url || `https://${currentProject.name.toLowerCase().replace(/\s+/g, '-')}.opifex.run` : 'https://sandbox.opifex.run'}</span>
                  <RotateCw className="w-2.5 h-2.5 text-slate-300 hover:text-slate-500 cursor-pointer" />
                </div>
              </div>

              {/* Simulated iframe Canvas display */}
              <div className="flex-1 overflow-auto bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-6 text-center select-none font-sans">
                <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-xl">
                  <div className="flex items-center gap-2.5 mb-3 text-left">
                    <div className="p-1.5 bg-indigo-500/10 border border-indigo-500/20 rounded-lg text-indigo-400">
                      <Cpu className="w-4 h-4 animate-spin" />
                    </div>
                    <div>
                      <h2 className="font-semibold text-xs text-white tracking-tight">Active Container Frame</h2>
                      <p className="text-[9px] text-slate-500 font-mono">opifex_applet_stream • PORT: 3000</p>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 text-left leading-relaxed mb-4">
                    The compiler compiled your react tree correctly. Code updates are listening on dev gateway.
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-800/60 text-left">
                    <button 
                      className="px-3 py-1.5 bg-indigo-600 text-white rounded text-[10px] font-semibold"
                      onClick={() => {
                        addLog({
                          level: 'success',
                          message: 'Simulator action: trigger custom container webhook',
                          source: 'runner'
                        });
                      }}
                    >
                      Trigger Pulse
                    </button>
                    <div className="text-[10px] font-mono text-indigo-400 bg-indigo-950/40 px-2 py-1 border border-indigo-500/10 rounded">
                      Pulses: 12
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3.2 Opifex AI Architect Chat interface */}
        <div className="h-80 bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 flex flex-col overflow-hidden">
          <div className="h-9 px-4 border-b border-slate-200 dark:border-slate-900/80 bg-slate-50 dark:bg-slate-950 flex items-center justify-between shrink-0 select-none">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">Opifex Assistant</span>
            </div>
            <button
              onClick={clearChat}
              className="text-[9px] font-mono uppercase text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:underline"
            >
              Clear
            </button>
          </div>

          {/* Messages display */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs scrollbar-none">
            {chatMessages.map((msg) => {
              const isAssistant = msg.role === 'assistant';
              return (
                <div 
                  key={msg.id} 
                  className={`flex gap-3 ${isAssistant ? 'justify-start' : 'justify-end'}`}
                >
                  {isAssistant && (
                    <div className="w-6 h-6 rounded bg-indigo-600 text-white font-bold flex items-center justify-center text-[10px] uppercase shrink-0">
                      Ω
                    </div>
                  )}
                  <div className={`max-w-[80%] rounded-xl p-3 border leading-relaxed ${
                    isAssistant
                      ? 'bg-slate-50 dark:bg-slate-900/30 border-slate-200 dark:border-slate-800/80 text-slate-800 dark:text-slate-200'
                      : 'bg-indigo-600 text-white border-transparent'
                  }`}>
                    <p className="whitespace-pre-wrap select-text">{msg.content}</p>

                    {/* Reasoning Expansion mockup */}
                    {isAssistant && msg.thoughts && (
                      <div className="mt-2.5 border-t border-slate-200 dark:border-slate-800/60 pt-2 text-[10px] text-slate-400 font-mono">
                        <span className="font-bold text-indigo-500 dark:text-indigo-400">ARCHITECT_THOUGHTS:</span> {msg.thoughts}
                      </div>
                    )}

                    {/* Files affected list */}
                    {isAssistant && msg.filesAffected && msg.filesAffected.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {msg.filesAffected.map(f => (
                          <span key={f} className="inline-flex items-center gap-1 px-2 py-0.5 bg-slate-200 dark:bg-slate-900 border border-slate-300/40 dark:border-slate-800 rounded font-mono text-[9px] text-slate-600 dark:text-slate-400 uppercase font-semibold">
                            <Check className="w-2.5 h-2.5 text-emerald-500" /> {f}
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
                <div className="w-6 h-6 rounded bg-indigo-600 text-white font-bold flex items-center justify-center text-[10px] shrink-0 animate-bounce">
                  Ω
                </div>
                <div className="max-w-[80%] rounded-xl p-3 border bg-slate-50 dark:bg-slate-900/30 border-slate-200 dark:border-slate-800/80 text-slate-500 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-ping" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-indigo-500">Executing compiler steps ({aiStep}/4)</span>
                  </div>
                  <div className="h-1 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-indigo-500"
                      initial={{ width: '0%' }}
                      animate={{ width: `${(aiStep / 4) * 100}%` }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Form input */}
          <form onSubmit={handleSendChat} className="p-2 border-t border-slate-200 dark:border-slate-900 bg-slate-50 dark:bg-slate-950 flex gap-2 shrink-0">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={isAiThinking ? 'AI compilation in progress...' : 'Add a metrics card to the application...'}
              disabled={isAiThinking}
              className="flex-1 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-xs focus:outline-none focus:border-indigo-500 text-slate-800 dark:text-slate-100 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={!chatInput.trim() || isAiThinking}
              className="p-2 bg-indigo-600 hover:bg-indigo-500 active:scale-95 disabled:opacity-40 disabled:scale-100 text-white rounded-lg transition-all border border-indigo-500/20 shrink-0 flex items-center justify-center"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
