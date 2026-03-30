import React from 'react';
import './OutputPanel.css';

interface OutputPanelProps {
  content: string;
}

const OutputPanel: React.FC<OutputPanelProps> = ({ content }) => {
  return (
    <div className="output-panel">
      <div className="output-content">
        {content ? (
          <pre className="output-text">{content}</pre>
        ) : (
          <div className="empty-output">
            <span className="empty-icon">📤</span>
            <p>Output will appear here after running your code</p>
            <small>Try writing some code and clicking "Run Code"</small>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputPanel;