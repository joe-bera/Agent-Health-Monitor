'use client';

import { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, XCircle, Clock } from 'lucide-react';
import { Agent, ExecutionLog } from '@/lib/types';
import { StatusBadge } from './StatusBadge';

interface AgentDrawerProps {
  agent: Agent | null;
  isOpen: boolean;
  onClose: () => void;
}

function formatTimestamp(date: Date): string {
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function formatDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

function LogResultIcon({ result }: { result: ExecutionLog['result'] }) {
  switch (result) {
    case 'success':
      return <CheckCircle size={14} className="text-status-healthy" />;
    case 'failure':
      return <XCircle size={14} className="text-status-critical" />;
    case 'pending':
      return <Clock size={14} className="text-status-warning" />;
  }
}

export function AgentDrawer({ agent, isOpen, onClose }: AgentDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

  const handleClickOutside = useCallback(
    (event: MouseEvent) => {
      if (
        drawerRef.current &&
        !drawerRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleClickOutside);
      // Focus the close button when drawer opens
      setTimeout(() => closeButtonRef.current?.focus(), 100);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, handleKeyDown, handleClickOutside]);

  return (
    <AnimatePresence>
      {isOpen && agent && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/50 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Drawer */}
          <motion.div
            ref={drawerRef}
            className="fixed right-0 top-0 h-full w-full sm:w-[400px] bg-surface border-l border-border z-50 flex flex-col"
            initial={{ x: '100%', opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
          >
            {/* Header */}
            <div className="flex items-start justify-between p-5 border-b border-border">
              <div className="flex-1 min-w-0">
                <h2
                  id="drawer-title"
                  className="text-text-primary font-semibold text-xl mb-2 truncate"
                >
                  {agent.name}
                </h2>
                <StatusBadge
                  status={agent.status}
                  message={agent.statusMessage}
                />
              </div>
              <button
                ref={closeButtonRef}
                onClick={onClose}
                className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-background transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
                aria-label="Close drawer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Agent Info */}
            <div className="p-5 border-b border-border">
              <p className="text-text-secondary text-sm mb-4">
                {agent.description}
              </p>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-text-secondary block mb-1">Uptime</span>
                  <span className="text-text-primary font-mono font-medium">
                    {agent.uptime}%
                  </span>
                </div>
                <div>
                  <span className="text-text-secondary block mb-1">
                    Last Active
                  </span>
                  <span className="text-text-primary font-mono text-xs">
                    {formatTimestamp(agent.lastActive)}
                  </span>
                </div>
              </div>
            </div>

            {/* Logs */}
            <div className="flex-1 overflow-hidden flex flex-col">
              <div className="px-5 py-3 border-b border-border">
                <h3 className="text-text-primary font-medium text-sm">
                  Execution Log ({agent.logs.length} entries)
                </h3>
              </div>

              <div className="flex-1 overflow-y-auto">
                <table className="w-full text-xs font-mono">
                  <thead className="sticky top-0 bg-surface">
                    <tr className="text-text-secondary text-left">
                      <th className="px-5 py-2 font-medium">Timestamp</th>
                      <th className="px-2 py-2 font-medium">Action</th>
                      <th className="px-2 py-2 font-medium text-center">Result</th>
                      <th className="px-5 py-2 font-medium text-right">Duration</th>
                    </tr>
                  </thead>
                  <tbody>
                    {agent.logs.map((log) => (
                      <tr
                        key={log.id}
                        className="border-t border-border/50 hover:bg-background/50 transition-colors"
                      >
                        <td className="px-5 py-2.5 text-text-secondary whitespace-nowrap">
                          {formatTimestamp(log.timestamp)}
                        </td>
                        <td className="px-2 py-2.5 text-text-primary">
                          <div className="truncate max-w-[140px]" title={log.action}>
                            {log.action}
                          </div>
                          {log.details && (
                            <div className="text-status-critical text-[10px] truncate max-w-[140px]" title={log.details}>
                              {log.details}
                            </div>
                          )}
                        </td>
                        <td className="px-2 py-2.5 text-center">
                          <div className="flex items-center justify-center">
                            <LogResultIcon result={log.result} />
                          </div>
                        </td>
                        <td className="px-5 py-2.5 text-text-secondary text-right">
                          {formatDuration(log.duration)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
