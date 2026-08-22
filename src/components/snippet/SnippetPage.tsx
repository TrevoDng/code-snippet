// src/components/snippet/SnippetPage.tsx
import React from 'react';
import CodeSnippetGenerator from './CodeSnippetGenerator';

const SnippetPage: React.FC = () => {
  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>📝 Code Snippet Generator</h1>
        <p style={subtitleStyle}>
          Create beautiful code snippets with syntax highlighting
        </p>
      </div>
      <CodeSnippetGenerator />
    </div>
  );
};

const pageStyle: React.CSSProperties = {
  minHeight: '100vh',
  backgroundColor: '#1a1a1a',
};

const headerStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '30px 20px 10px',
};

const titleStyle: React.CSSProperties = {
  fontSize: '2.5rem',
  color: '#e0e0e0',
  marginBottom: '8px',
  fontWeight: '700',
};

const subtitleStyle: React.CSSProperties = {
  color: '#888',
  fontSize: '1.1rem',
};

export default SnippetPage;