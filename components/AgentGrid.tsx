'use client';

import { motion } from 'framer-motion';
import { Agent } from '@/lib/types';
import { AgentCard } from './AgentCard';

interface AgentGridProps {
  agents: Agent[];
  onAgentClick: (agent: Agent) => void;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function AgentGrid({ agents, onAgentClick }: AgentGridProps) {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {agents.map((agent) => (
        <AgentCard
          key={agent.id}
          agent={agent}
          onClick={() => onAgentClick(agent)}
        />
      ))}
    </motion.div>
  );
}
