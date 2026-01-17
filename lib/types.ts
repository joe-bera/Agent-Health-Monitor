export type AgentStatus = 'healthy' | 'warning' | 'critical';

export type LogResult = 'success' | 'failure' | 'pending';

export interface ExecutionLog {
  id: string;
  timestamp: Date;
  action: string;
  result: LogResult;
  duration: number; // milliseconds
  details?: string;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  status: AgentStatus;
  lastActive: Date;
  uptime: number; // percentage
  logs: ExecutionLog[];
  statusMessage?: string; // Optional status message for warning/critical states
}

export interface AgentStats {
  healthy: number;
  warning: number;
  critical: number;
}
