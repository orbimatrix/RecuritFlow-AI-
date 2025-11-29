export interface Job {
  id: string;
  title: string;
  department: string;
  status: 'Active' | 'Draft' | 'Closed';
  applicants: number;
  automationScore: number;
}

export interface Candidate {
  id: string;
  name: string;
  role: string;
  matchScore?: number;
  aiAnalysis?: string;
  status: 'New' | 'Screening' | 'Interview' | 'Offer' | 'Rejected';
  resumeText: string;
}

export interface WorkflowStep {
  id: string;
  type: 'trigger' | 'action' | 'condition' | 'ai';
  title: string;
  description: string;
  icon: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum Page {
  DASHBOARD = 'DASHBOARD',
  WORKFLOW = 'WORKFLOW',
  CANDIDATES = 'CANDIDATES',
  MARKET_RESEARCH = 'MARKET_RESEARCH',
  ASSISTANT = 'ASSISTANT'
}

export type PublicView = 'landing' | 'login' | 'signup' | 'features' | 'pricing' | 'blog' | 'contact';
