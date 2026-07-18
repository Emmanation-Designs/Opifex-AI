import { create } from 'zustand';
import { Project, FileItem, ChatMessage, LogItem, UserProfile, SystemStats } from '../types';

interface AppState {
  // Theme state
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;

  // Auth state
  user: UserProfile | null;
  setUser: (user: UserProfile | null) => void;
  login: (email: string, name: string) => void;
  logout: () => void;

  // Projects state
  projects: Project[];
  currentProject: Project | null;
  setCurrentProject: (project: Project | null) => void;
  addProject: (project: Omit<Project, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => Project;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  // Builder File System State
  files: FileItem[];
  setFiles: (files: FileItem[]) => void;
  selectedFilePath: string | null;
  setSelectedFilePath: (path: string | null) => void;
  openedTabs: string[];
  openTab: (path: string) => void;
  closeTab: (path: string) => void;
  updateFileContent: (path: string, newContent: string) => void;

  // Builder Console Logs
  logs: LogItem[];
  addLog: (log: Omit<LogItem, 'id' | 'timestamp'>) => void;
  clearLogs: () => void;

  // Assistant Chat State
  chatMessages: ChatMessage[];
  addChatMessage: (msg: Omit<ChatMessage, 'id' | 'timestamp'>) => void;
  clearChat: () => void;

  // System dashboard telemetry
  stats: SystemStats;
  refreshStats: () => void;
}

const initialProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'Opifex Analytics Dashboard',
    description: 'Real-time telemetry and user engagement tracking panel styled with elegant dark grids.',
    createdAt: '2026-07-10T12:00:00Z',
    updatedAt: '2026-07-16T15:30:00Z',
    status: 'running',
    visibility: 'public',
    branch: 'main',
    framework: 'react',
    url: 'https://analytics.opifex.run',
    githubRepo: 'opifex-labs/analytics-dashboard',
    envVars: [
      { key: 'ANALYTICS_KEY', value: 'opfx_live_9a2f38bc', isSecret: true },
      { key: 'API_ENDPOINT', value: 'https://api.opifex.run/v1', isSecret: false }
    ]
  },
  {
    id: 'proj-2',
    name: 'Personal Portfolio Card',
    description: 'Minimalist static developer greeting card featuring Space Grotesk headings.',
    createdAt: '2026-07-12T09:15:00Z',
    updatedAt: '2026-07-15T18:45:00Z',
    status: 'idle',
    visibility: 'private',
    branch: 'dev',
    framework: 'static',
    url: 'https://portfolio.opifex.run',
    envVars: []
  },
  {
    id: 'proj-3',
    name: 'Collaborative Editor Service',
    description: 'A modular Node.js API server utilizing WebSockets for concurrent editing state synchronization.',
    createdAt: '2026-07-14T14:20:00Z',
    updatedAt: '2026-07-17T11:10:00Z',
    status: 'error',
    visibility: 'private',
    branch: 'main',
    framework: 'node',
    githubRepo: 'opifex-labs/sync-engine',
    envVars: [
      { key: 'REDIS_URL', value: 'redis://default:abc123xyz@redis.opifex.run:6379', isSecret: true }
    ]
  }
];

const initialFiles: FileItem[] = [
  {
    name: 'src',
    path: 'src',
    type: 'directory',
    children: [
      {
        name: 'App.tsx',
        path: 'src/App.tsx',
        type: 'file',
        language: 'typescript',
        content: `import React, { useState } from 'react';\nimport { LineChart, Sparkles } from 'lucide-react';\n\nexport default function App() {\n  const [count, setCount] = useState(0);\n\n  return (\n    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-8 font-sans">\n      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden group">\n        <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-all duration-500" />\n        \n        <div className="flex items-center gap-3 mb-6">\n          <div className="p-2.5 bg-indigo-500/10 border border-indigo-500/20 rounded-xl text-indigo-400">\n            <Sparkles className="w-5 h-5" />\n          </div>\n          <div>\n            <h2 className="font-semibold text-lg tracking-tight">Opifex Applet</h2>\n            <p className="text-xs text-slate-500">v1.0.0 • Connected to Live Container</p>\n          </div>\n        </div>\n\n        <p className="text-sm text-slate-400 mb-6 leading-relaxed">\n          This React application has been fully compiled and is running server-side in a sandboxed secure workspace container.\n        </p>\n\n        <div className="flex items-center justify-between pt-4 border-t border-slate-800">\n          <button \n            onClick={() => setCount(prev => prev + 1)}\n            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 active:translate-y-[1px] text-white rounded-lg text-sm font-medium transition-all shadow-md shadow-indigo-600/10"\n          >\n            Trigger Pulse\n          </button>\n          <div className="text-xs font-mono text-indigo-400 bg-indigo-950/40 px-3 py-1.5 border border-indigo-500/10 rounded-md">\n            Pulses: {count}\n          </div>\n        </div>\n      </div>\n    </div>\n  );\n}`
      },
      {
        name: 'index.css',
        path: 'src/index.css',
        type: 'file',
        language: 'css',
        content: `@import "tailwindcss";\n\n@theme {\n  --font-sans: "Inter", sans-serif;\n  --font-mono: "JetBrains Mono", monospace;\n}`
      },
      {
        name: 'main.tsx',
        path: 'src/main.tsx',
        type: 'file',
        language: 'typescript',
        content: `import { StrictMode } from 'react';\nimport { createRoot } from 'react-dom/client';\nimport App from './App';\nimport './index.css';\n\ncreateRoot(document.getElementById('root')!).render(\n  <StrictMode>\n    <App />\n  </StrictMode>,\n);`
      }
    ]
  },
  {
    name: 'package.json',
    path: 'package.json',
    type: 'file',
    language: 'json',
    content: `{\n  "name": "opifex-applet",\n  "private": true,\n  "version": "1.0.0",\n  "type": "module",\n  "scripts": {\n    "dev": "vite",\n    "build": "vite build"\n  },\n  "dependencies": {\n    "react": "^19.0.0",\n    "react-dom": "^19.0.0",\n    "lucide-react": "^0.450.0"\n  }\n}`
  },
  {
    name: 'vite.config.ts',
    path: 'vite.config.ts',
    type: 'file',
    language: 'typescript',
    content: `import { defineConfig } from 'vite';\nimport react from '@vitejs/plugin-react';\nimport tailwindcss from '@tailwindcss/vite';\n\nexport default defineConfig({\n  plugins: [react(), tailwindcss()],\n});`
  }
];

const initialMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    role: 'assistant',
    content: `Welcome to the **Opifex Interactive Studio**! I am your AI Architect. 

I've provisioned a secure sandbox running a Node-Vite container. I've pre-seeded the environment with an elegant dashboard boilerplate using React and Tailwind CSS. 

Here is what you can do next:
1. Make code modifications in the center editor panel.
2. Tell me what changes you want to make in natural language (e.g., *"Add a metrics card showing user retention"*).
3. Watch the dynamic terminal output compile and host your changes in real-time.

What would you like to build?`,
    timestamp: '2026-07-17T16:50:00Z',
    thoughts: 'Greeting user and presenting available actions. Describing container and setup options.'
  }
];

const initialLogs: LogItem[] = [
  { id: 'log-1', timestamp: '2026-07-17T16:49:50Z', level: 'info', message: 'Provisioning secure sandbox sandbox_opfx_container_9a2...', source: 'builder' },
  { id: 'log-2', timestamp: '2026-07-17T16:49:51Z', level: 'info', message: 'Pulling docker image node:20-alpine...', source: 'builder' },
  { id: 'log-3', timestamp: '2026-07-17T16:49:52Z', level: 'success', message: 'Container spun up successfully (Ready in 1.4s)', source: 'builder' },
  { id: 'log-4', timestamp: '2026-07-17T16:49:53Z', level: 'info', message: 'npm install --no-audit --prefer-offline', source: 'runner' },
  { id: 'log-5', timestamp: '2026-07-17T16:49:55Z', level: 'success', message: 'Packages resolved. Installed 42 dependencies in 2.1s', source: 'runner' },
  { id: 'log-6', timestamp: '2026-07-17T16:49:56Z', level: 'info', message: 'vite dev --host 0.0.0.0 --port 3000', source: 'runner' },
  { id: 'log-7', timestamp: '2026-07-17T16:49:56Z', level: 'success', message: '➜ Local:   http://localhost:3000/', source: 'runner' },
  { id: 'log-8', timestamp: '2026-07-17T16:49:56Z', level: 'success', message: '➜ Network: http://172.18.0.2:3000/', source: 'runner' }
];

export const useStore = create<AppState>((set, get) => ({
  // Theme state
  theme: (localStorage.getItem('opifex-theme') as 'light' | 'dark') || 'dark',
  toggleTheme: () => {
    const nextTheme = get().theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('opifex-theme', nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    set({ theme: nextTheme });
  },
  setTheme: (theme) => {
    localStorage.setItem('opifex-theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    set({ theme });
  },

  // Auth state
  user: {
    id: 'usr-default',
    email: 'architect@opifex.run',
    name: 'Lead Architect',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
    role: 'Principal Engineer'
  },
  setUser: (user) => set({ user }),
  login: (email, name) => {
    const user: UserProfile = {
      id: 'usr-' + Math.random().toString(36).substr(2, 9),
      email,
      name,
      avatarUrl: `https://api.dicebear.com/7.x/bottts/svg?seed=${name}`,
      role: 'Staff Engineer'
    };
    set({ user });
  },
  logout: () => set({ user: null, currentProject: null }),

  // Projects state
  projects: initialProjects,
  currentProject: initialProjects[0],
  setCurrentProject: (project) => {
    set({ currentProject: project });
    if (project) {
      // Add custom logs for switching project context
      get().addLog({
        level: 'info',
        message: `Loaded project workspace: ${project.name}`,
        source: 'builder'
      });
    }
  },
  addProject: (newProj) => {
    const created: Project = {
      ...newProj,
      id: 'proj-' + Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'idle'
    };
    set((state) => ({
      projects: [created, ...state.projects],
      currentProject: created
    }));
    return created;
  },
  updateProject: (id, updates) => {
    set((state) => {
      const updatedProjects = state.projects.map((p) =>
        p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
      );
      const updatedCurrent =
        state.currentProject?.id === id
          ? { ...state.currentProject, ...updates, updatedAt: new Date().toISOString() }
          : state.currentProject;
      return {
        projects: updatedProjects,
        currentProject: updatedCurrent
      };
    });
  },
  deleteProject: (id) => {
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id),
      currentProject: state.currentProject?.id === id ? null : state.currentProject
    }));
  },

  // Builder File System State
  files: initialFiles,
  setFiles: (files) => set({ files }),
  selectedFilePath: 'src/App.tsx',
  setSelectedFilePath: (selectedFilePath) => set({ selectedFilePath }),
  openedTabs: ['src/App.tsx'],
  openTab: (path) => {
    set((state) => {
      const tabs = state.openedTabs.includes(path)
        ? state.openedTabs
        : [...state.openedTabs, path];
      return {
        openedTabs: tabs,
        selectedFilePath: path
      };
    });
  },
  closeTab: (path) => {
    set((state) => {
      const nextTabs = state.openedTabs.filter((t) => t !== path);
      let nextSelected = state.selectedFilePath;
      if (state.selectedFilePath === path) {
        nextSelected = nextTabs.length > 0 ? nextTabs[nextTabs.length - 1] : null;
      }
      return {
        openedTabs: nextTabs,
        selectedFilePath: nextSelected
      };
    });
  },
  updateFileContent: (path, newContent) => {
    set((state) => {
      const updateNode = (nodes: FileItem[]): FileItem[] => {
        return nodes.map((node) => {
          if (node.path === path) {
            return { ...node, content: newContent };
          }
          if (node.type === 'directory' && node.children) {
            return { ...node, children: updateNode(node.children) };
          }
          return node;
        });
      };
      return { files: updateNode(state.files) };
    });
  },

  // Builder Console Logs
  logs: initialLogs,
  addLog: (log) => {
    const newLog: LogItem = {
      ...log,
      id: 'log-' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString()
    };
    set((state) => ({ logs: [...state.logs.slice(-250), newLog] }));
  },
  clearLogs: () => set({ logs: [] }),

  // Assistant Chat State
  chatMessages: initialMessages,
  addChatMessage: (msg) => {
    const newMsg: ChatMessage = {
      ...msg,
      id: 'msg-' + Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString()
    };
    set((state) => ({ chatMessages: [...state.chatMessages, newMsg] }));
  },
  clearChat: () => set({ chatMessages: [] }),

  // System stats telemetry
  stats: {
    activeContainers: 4,
    totalBuilds: 142,
    apiRequests: 8930,
    cpuUsage: 24,
    memoryUsage: 48
  },
  refreshStats: () => {
    set({
      stats: {
        activeContainers: Math.floor(Math.random() * 3) + 3,
        totalBuilds: 140 + Math.floor(Math.random() * 10),
        apiRequests: 8900 + Math.floor(Math.random() * 100),
        cpuUsage: Math.floor(Math.random() * 40) + 10,
        memoryUsage: Math.floor(Math.random() * 15) + 40
      }
    });
  }
}));
