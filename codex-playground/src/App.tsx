import React, { useState } from 'react';
import CodeEditor from './components/CodeEditor';
import OutputPanel from './components/OutputPanel';
import AgentStatus from './components/AgentStatus';
import './App.css';

const App: React.FC = () => {
  const [code, setCode] = useState<string>('// Welcome to Codex Live Coding Playground!\n// Write your code here and see instant results\n\nfunction helloWorld() {\n  return "Hello from Codex! 🚀";\n}\n\nconsole.log(helloWorld());');
  const [output, setOutput] = useState<string>('');
  const [language, setLanguage] = useState<string>('javascript');
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const languages = [
    { value: 'javascript', label: 'JavaScript' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'python', label: 'Python' },
    { value: 'html', label: 'HTML/CSS' }
  ];

  const executeCode = async () => {
    setIsRunning(true);
    setOutput('Executing code... ⚡');
    
    // Simulate code execution with different behaviors per language
    setTimeout(() => {
      let result = '';
      
      switch(language) {
        case 'javascript':
          try {
            // Safe execution simulation
            const func = new Function(code);
            result = 'Code executed successfully! ✅\n' + String(func());
          } catch (error) {
            result = 'Error: ' + (error as Error).message;
          }
          break;
          
        case 'typescript':
          result = 'TypeScript code compiled and executed! 📘\nThis would normally show type checking results.';
          break;
          
        case 'python':
          result = 'Python code executed! 🐍\nSimulated output from Python interpreter.';
          break;
          
        case 'html':
          result = 'HTML rendered! 🌐\nThis would show a live preview of the HTML/CSS.';
          break;
      }
      
      setOutput(result);
      setIsRunning(false);
    }, 1000);
  };

  const clearOutput = () => {
    setOutput('');
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>💻 Codex Live Coding Playground</h1>
        <p>Experience real-time coding with AI assistance</p>
      </header>
      
      <div className="app-content">
        <div className="controls">
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="language-selector"
          >
            {languages.map(lang => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
          
          <button 
            onClick={executeCode} 
            disabled={isRunning}
            className="run-button"
          >
            {isRunning ? 'Running...' : 'Run Code ▶️'}
          </button>
          
          <button 
            onClick={clearOutput} 
            className="clear-button"
          >
            Clear Output 🗑️
          </button>
        </div>
        
        <div className="panels">
          <div className="editor-panel">
            <h3>Code Editor</h3>
            <CodeEditor 
              value={code} 
              onChange={setCode}
              language={language}
            />
          </div>
          
          <div className="output-panel">
            <h3>Output</h3>
            <OutputPanel content={output} />
          </div>
        </div>
        
        <AgentStatus 
          agentName="Codex" 
          capabilities={[
            'Real-time code execution',
            'Multiple language support',
            'Instant feedback',
            'Error handling'
          ]}
        />
      </div>
    </div>
  );
};

export default App;