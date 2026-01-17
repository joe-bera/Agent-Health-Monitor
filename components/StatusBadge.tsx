'use client';

import { motion } from 'framer-motion';
import { CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { AgentStatus } from '@/lib/types';

interface StatusBadgeProps {
  status: AgentStatus;
  message?: string;
  size?: 'sm' | 'md';
}

const statusConfig = {
  healthy: {
    color: '#00ff88',
    bgColor: 'rgba(0, 255, 136, 0.1)',
    borderColor: 'rgba(0, 255, 136, 0.3)',
    label: 'Healthy',
    Icon: CheckCircle,
  },
  warning: {
    color: '#ffaa00',
    bgColor: 'rgba(255, 170, 0, 0.1)',
    borderColor: 'rgba(255, 170, 0, 0.3)',
    label: 'Warning',
    Icon: AlertTriangle,
  },
  critical: {
    color: '#ff3366',
    bgColor: 'rgba(255, 51, 102, 0.1)',
    borderColor: 'rgba(255, 51, 102, 0.3)',
    label: 'Critical',
    Icon: XCircle,
  },
};

export function StatusBadge({ status, message, size = 'md' }: StatusBadgeProps) {
  const config = statusConfig[status];
  const Icon = config.Icon;
  const iconSize = size === 'sm' ? 12 : 16;
  const textSize = size === 'sm' ? 'text-xs' : 'text-sm';
  const padding = size === 'sm' ? 'px-2 py-0.5' : 'px-3 py-1';

  return (
    <motion.div
      className={`inline-flex items-center gap-1.5 rounded-full ${padding}`}
      style={{
        backgroundColor: config.bgColor,
        border: `1px solid ${config.borderColor}`,
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
    >
      <Icon size={iconSize} style={{ color: config.color }} />
      <span className={`${textSize} font-medium`} style={{ color: config.color }}>
        {message || config.label}
      </span>
    </motion.div>
  );
}
