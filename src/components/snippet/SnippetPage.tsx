// src/components/snippet/SnippetPage.tsx
import React from 'react';
import CodeSnippetGenerator from './CodeSnippetGenerator';
import './SnippetPage.css';

const SnippetPage: React.FC = () => {
  return (
    <div className="snippet-page">
      <div className="snippet-header">
        <h1>📝 Code Snippet Generator</h1>
        <p>Create beautiful code snippets with syntax highlighting and auto-scaling</p>
      </div>
      <CodeSnippetGenerator />
    </div>
  );
};

export default SnippetPage;
