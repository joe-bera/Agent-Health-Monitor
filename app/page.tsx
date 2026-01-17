'use client';

import { useState, useCallback } from 'react';
import { Header } from '@/components/Header';
import { AgentGrid } from '@/components/AgentGrid';
import { AgentDrawer } from '@/components/AgentDrawer';
import { mockAgents, getAgentStats } from '@/lib/mock-data';
import { Agent } from '@/lib/types';

export default function Dashboard() {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const stats = getAgentStats();

  const handleAgentClick = useCallback((agent: Agent) => {
    setSelectedAgent(agent);
    setIsDrawerOpen(true);
  }, []);

  const handleCloseDrawer = useCallback(() => {
    setIsDrawerOpen(false);
    // Delay clearing selected agent for exit animation
    setTimeout(() => setSelectedAgent(null), 300);
  }, []);

  const handleRefresh = useCallback(() => {
    setLastUpdated(new Date());
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header
        stats={stats}
        lastUpdated={lastUpdated}
        onRefresh={handleRefresh}
      />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <AgentGrid agents={mockAgents} onAgentClick={handleAgentClick} />
      </main>

      <AgentDrawer
        agent={selectedAgent}
        isOpen={isDrawerOpen}
        onClose={handleCloseDrawer}
      />
    </div>
  );
}
