import React from 'react';
import './CodeEditor.css';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  language: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({ value, onChange, language }) => {
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className="code-editor">
      <div className="editor-header">
        <span className="file-name">code.{language}</span>
        <span className="language-badge">{language.toUpperCase()}</span>
      </div>
      <textarea
        value={value}
        onChange={handleChange}
        className="editor-textarea"
        placeholder={`Write your ${language} code here...`}
        spellCheck="false"
      />
      <div className="editor-footer">
        <span className="hint">💡 Tip: Try writing functions and calling them!</span>
      </div>
    </div>
  );
};

export default CodeEditor;