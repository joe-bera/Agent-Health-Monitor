'use client';

import { motion } from 'framer-motion';
import { Agent } from '@/lib/types';
import { StatusBadge } from './StatusBadge';
import { Clock } from 'lucide-react';

interface AgentCardProps {
  agent: Agent;
  onClick: () => void;
}

const statusGlowConfig = {
  healthy: {
    color: '#00ff88',
    animation: {
      boxShadow: [
        '0 0 4px rgba(0, 255, 136, 0.3), 0 0 8px rgba(0, 255, 136, 0.1)',
        '0 0 8px rgba(0, 255, 136, 0.5), 0 0 16px rgba(0, 255, 136, 0.2)',
        '0 0 4px rgba(0, 255, 136, 0.3), 0 0 8px rgba(0, 255, 136, 0.1)',
      ],
    },
    transition: {
      duration: 2,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
  warning: {
    color: '#ffaa00',
    animation: {
      boxShadow: [
        '0 0 4px rgba(255, 170, 0, 0.3), 0 0 8px rgba(255, 170, 0, 0.1)',
        '0 0 8px rgba(255, 170, 0, 0.6), 0 0 16px rgba(255, 170, 0, 0.3)',
        '0 0 4px rgba(255, 170, 0, 0.3), 0 0 8px rgba(255, 170, 0, 0.1)',
      ],
    },
    transition: {
      duration: 0.5,
      ease: 'easeInOut',
      repeat: Infinity,
    },
  },
  critical: {
    color: '#ff3366',
    animation: {
      boxShadow: '0 0 8px rgba(255, 51, 102, 0.5), 0 0 16px rgba(255, 51, 102, 0.3)',
      x: [0, -2, 2, -2, 2, 0],
    },
    transition: {
      boxShadow: { duration: 0 },
      x: { duration: 0.4, ease: 'easeInOut' },
    },
  },
};

function formatLastActive(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
}

export function AgentCard({ agent, onClick }: AgentCardProps) {
  const glowConfig = statusGlowConfig[agent.status];

  return (
    <motion.button
      className="w-full text-left bg-surface rounded-card border border-border p-5 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
      onClick={onClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
        ...glowConfig.animation,
      }}
      transition={{
        opacity: { duration: 0.3 },
        y: { duration: 0.3 },
        ...glowConfig.transition,
      }}
      whileHover={{
        y: -2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        transition: { duration: 0.2 },
      }}
      whileFocus={{
        y: -2,
        borderColor: 'rgba(255, 255, 255, 0.2)',
        transition: { duration: 0.2 },
      }}
      style={{
        borderColor: `${glowConfig.color}33`,
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-text-primary font-semibold text-lg leading-tight">
          {agent.name}
        </h3>
        <StatusBadge
          status={agent.status}
          message={agent.statusMessage}
          size="sm"
        />
      </div>

      <p className="text-text-secondary text-sm mb-4 line-clamp-2">
        {agent.description}
      </p>

      <div className="flex items-center justify-between text-xs text-text-secondary">
        <div className="flex items-center gap-1.5">
          <Clock size={12} />
          <span>{formatLastActive(agent.lastActive)}</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-text-primary font-medium">{agent.uptime}%</span>
          <span>uptime</span>
        </div>
      </div>
    </motion.button>
  );
}
