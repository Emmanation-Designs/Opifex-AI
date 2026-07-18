export interface Project {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  status: 'idle' | 'building' | 'running' | 'error';
  visibility: 'private' | 'public';
  branch: string;
  framework: 'react' | 'node' | 'nextjs' | 'static';
  url?: string;
  githubRepo?: string;
  envVars: Array<{ key: string; value: string; isSecret: boolean }>;
}

export interface FileItem {
  name: string;
  path: string;
  type: 'file' | 'directory';
  children?: FileItem[];
  content?: string;
  language?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  thoughts?: string;
  filesAffected?: string[];
  status?: 'pending' | 'success' | 'error';
}

export interface LogItem {
  id: string;
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success';
  message: string;
  source: 'builder' | 'runner' | 'git' | 'database';
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  avatarUrl?: string;
  role?: string;
}

export interface SystemStats {
  activeContainers: number;
  totalBuilds: number;
  apiRequests: number;
  cpuUsage: number;
  memoryUsage: number;
}
