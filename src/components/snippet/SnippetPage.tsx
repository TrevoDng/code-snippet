import React from 'react';
//import CodeSnippetGenerator from './CodeSnippetGenerator';

const SnippetPage: React.FC = () => {
  return (
    <div style={{ padding: '20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <h1 style={{ fontSize: '2.5rem', color: '#1e3a5f' }}>
          📝 Code Snippet Generator
        </h1>
        <p style={{ color: '#6c757d', fontSize: '1.1rem' }}>
          Create beautiful code snippets with syntax highlighting and auto-scaling
        </p>
      </div>
      {/*<CodeSnippetGenerator />*/}
    </div>
  );
};

export default SnippetPage;