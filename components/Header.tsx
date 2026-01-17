'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Activity } from 'lucide-react';
import { AgentStats } from '@/lib/types';

interface HeaderProps {
  stats: AgentStats;
  lastUpdated: Date;
  onRefresh: () => void;
}

export function Header({ stats, lastUpdated, onRefresh }: HeaderProps) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    // Simulate refresh delay
    setTimeout(() => {
      onRefresh();
      setIsRefreshing(false);
    }, 1000);
  }, [onRefresh]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  return (
    <header className="bg-surface border-b border-border px-6 py-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        {/* Title */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-background">
            <Activity size={24} className="text-status-healthy" />
          </div>
          <div>
            <h1 className="text-text-primary font-semibold text-xl">
              Agent Heartbeat
            </h1>
            <p className="text-text-secondary text-sm">Mission Control Dashboard</p>
          </div>
        </div>

        {/* Stats and Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Stats */}
          <div className="flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-status-healthy" />
              <span className="text-text-primary font-medium">{stats.healthy}</span>
              <span className="text-text-secondary">Healthy</span>
            </div>
            <span className="text-border">|</span>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-status-warning" />
              <span className="text-text-primary font-medium">{stats.warning}</span>
              <span className="text-text-secondary">Warning</span>
            </div>
            <span className="text-border">|</span>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-status-critical" />
              <span className="text-text-primary font-medium">{stats.critical}</span>
              <span className="text-text-secondary">Critical</span>
            </div>
          </div>

          {/* Last Updated and Refresh */}
          <div className="flex items-center gap-3">
            <span className="text-text-secondary text-xs">
              Updated: {formatTime(lastUpdated)}
            </span>
            <motion.button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="p-2 rounded-lg bg-background text-text-secondary hover:text-text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 disabled:opacity-50"
              aria-label="Refresh data"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                animate={isRefreshing ? { rotate: 360 } : { rotate: 0 }}
                transition={
                  isRefreshing
                    ? { duration: 1, repeat: Infinity, ease: 'linear' }
                    : { duration: 0 }
                }
              >
                <RefreshCw size={18} />
              </motion.div>
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
}
