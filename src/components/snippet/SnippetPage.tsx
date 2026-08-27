// src/components/snippet/SnippetPage.tsx
import React from 'react';
import CodeSnippetGenerator from './CodeSnippetGenerator';
import TopNav from '../nav/TopNav';

const SnippetPage: React.FC = () => {
  return (
    <div style={pageStyle}>
      <TopNav />
      <div style={contentStyle}>
        <div style={headerStyle}>
          <h1 style={titleStyle}>
            <span style={{ color: '#ffffff' }}>Code</span>{' '}
            <span style={{ color: '#cc1866' }}>Snippet</span>{' '}
            <span style={{ color: '#ffffff' }}>Generator</span>
          </h1>
          <p style={subtitleStyle}>
            Create beautiful code snippets with syntax highlighting
          </p>
        </div>
        <CodeSnippetGenerator />
      </div>
    </div>
  );
};

const pageStyle: React.CSSProperties = {
  minHeight: '100vh',
  backgroundColor: '#1a1a1a',
};

const contentStyle: React.CSSProperties = {
  padding: '10px 20px 20px',
  maxWidth: '1400px',
  margin: '0 auto',
};

const headerStyle: React.CSSProperties = {
  textAlign: 'center',
  padding: '10px 20px 10px',
};

const titleStyle: React.CSSProperties = {
  fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
  marginBottom: '4px',
  fontWeight: '700',
  letterSpacing: '-0.5px',
};

const subtitleStyle: React.CSSProperties = {
  color: '#888',
  fontSize: 'clamp(0.95rem, 1.2vw, 1.1rem)',
  marginTop: '4px',
};

export default SnippetPage;
