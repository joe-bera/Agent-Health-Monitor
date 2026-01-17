import { Agent, ExecutionLog } from './types';

// Helper to generate random log entries
function generateLogs(count: number, agentType: string): ExecutionLog[] {
  const logs: ExecutionLog[] = [];
  const now = new Date();

  const actionsByType: Record<string, string[]> = {
    'legal-intake': [
      'Processed intake form',
      'Validated client information',
      'Generated case summary',
      'Sent confirmation email',
      'Updated CRM record',
      'Scheduled follow-up',
      'Extracted document metadata',
      'Classified case type',
    ],
    'real-estate': [
      'Scraped property listing',
      'Updated price database',
      'Detected new listing',
      'Geocoded address',
      'Fetched property images',
      'Calculated price per sqft',
      'Sent price alert',
      'Indexed neighborhood data',
    ],
    'email-responder': [
      'Analyzed incoming email',
      'Generated response draft',
      'Sent automated reply',
      'Categorized message',
      'Extracted action items',
      'Updated ticket status',
      'Escalated to human',
      'Archived conversation',
    ],
    'document-processor': [
      'OCR scan completed',
      'Extracted text content',
      'Classified document type',
      'Validated signatures',
      'Generated PDF/A',
      'Indexed for search',
      'Applied retention policy',
      'Synced to cloud storage',
    ],
    'lead-scorer': [
      'Evaluated lead quality',
      'Updated lead score',
      'Triggered nurture campaign',
      'Enriched contact data',
      'Analyzed engagement history',
      'Predicted conversion probability',
      'Assigned to sales rep',
      'Generated lead report',
    ],
    'calendar-sync': [
      'Synced calendar events',
      'Resolved scheduling conflict',
      'Sent meeting reminder',
      'Updated attendee list',
      'Booked conference room',
      'Generated meeting agenda',
      'Rescheduled appointment',
      'Processed cancellation',
    ],
  };

  const actions = actionsByType[agentType] || actionsByType['email-responder'];

  for (let i = 0; i < count; i++) {
    const minutesAgo = Math.floor(Math.random() * 1440); // Last 24 hours
    const timestamp = new Date(now.getTime() - minutesAgo * 60 * 1000);
    const action = actions[Math.floor(Math.random() * actions.length)];

    // Determine result based on probability
    const rand = Math.random();
    let result: 'success' | 'failure' | 'pending';
    if (rand < 0.75) {
      result = 'success';
    } else if (rand < 0.9) {
      result = 'failure';
    } else {
      result = 'pending';
    }

    logs.push({
      id: `log-${agentType}-${i}`,
      timestamp,
      action,
      result,
      duration: Math.floor(Math.random() * 5000) + 100, // 100ms to 5100ms
      details: result === 'failure'
        ? 'Error: ' + ['Timeout', 'Rate limited', 'Invalid response', 'Connection failed'][Math.floor(Math.random() * 4)]
        : undefined,
    });
  }

  // Sort by timestamp descending (most recent first)
  return logs.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

export const mockAgents: Agent[] = [
  {
    id: 'agent-1',
    name: 'Legal Intake Bot',
    description: 'Processes client intake forms and generates case summaries for the legal team.',
    status: 'healthy',
    lastActive: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    uptime: 99.8,
    logs: generateLogs(15, 'legal-intake'),
  },
  {
    id: 'agent-2',
    name: 'Real Estate Scraper',
    description: 'Monitors property listings and tracks price changes across multiple platforms.',
    status: 'warning',
    statusMessage: 'High API Latency',
    lastActive: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    uptime: 94.2,
    logs: generateLogs(10, 'real-estate'),
  },
  {
    id: 'agent-3',
    name: 'Email Responder',
    description: 'Automatically responds to common inquiries and routes complex messages to staff.',
    status: 'healthy',
    lastActive: new Date(Date.now() - 30 * 1000), // 30 seconds ago
    uptime: 99.9,
    logs: generateLogs(20, 'email-responder'),
  },
  {
    id: 'agent-4',
    name: 'Document Processor',
    description: 'Extracts, classifies, and indexes documents from various sources.',
    status: 'critical',
    statusMessage: 'Authentication Failed',
    lastActive: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
    uptime: 67.3,
    logs: generateLogs(5, 'document-processor'),
  },
  {
    id: 'agent-5',
    name: 'Lead Scorer',
    description: 'Evaluates and scores incoming leads based on engagement and demographic data.',
    status: 'healthy',
    lastActive: new Date(Date.now() - 1 * 60 * 1000), // 1 minute ago
    uptime: 99.5,
    logs: generateLogs(12, 'lead-scorer'),
  },
  {
    id: 'agent-6',
    name: 'Calendar Sync Agent',
    description: 'Synchronizes calendars across platforms and manages scheduling conflicts.',
    status: 'warning',
    statusMessage: 'Rate Limited',
    lastActive: new Date(Date.now() - 8 * 60 * 1000), // 8 minutes ago
    uptime: 91.7,
    logs: generateLogs(8, 'calendar-sync'),
  },
];

export function getAgentStats() {
  return {
    healthy: mockAgents.filter(a => a.status === 'healthy').length,
    warning: mockAgents.filter(a => a.status === 'warning').length,
    critical: mockAgents.filter(a => a.status === 'critical').length,
  };
}
