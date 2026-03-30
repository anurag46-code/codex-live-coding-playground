import React from 'react';
import './AgentStatus.css';

interface AgentStatusProps {
  agentName: string;
  capabilities: string[];
}

const AgentStatus: React.FC<AgentStatusProps> = ({ agentName, capabilities }) => {
  return (
    <div className="agent-status">
      <div className="status-header">
        <h3>🤖 {agentName} Agent Status</h3>
        <span className="status-indicator online">● Online</span>
      </div>
      
      <div className="capabilities">
        <h4>Capabilities:</h4>
        <ul>
          {capabilities.map((capability, index) => (
            <li key={index} className="capability-item">
              <span className="capability-icon">✨</span>
              {capability}
            </li>
          ))}
        </ul>
      </div>
      
      <div className="agent-info">
        <p className="info-text">
          This demo showcases {agentName}'s ability to handle real-time code execution 
          and provide instant feedback across multiple programming languages.
        </p>
      </div>
    </div>
  );
};

export default AgentStatus;