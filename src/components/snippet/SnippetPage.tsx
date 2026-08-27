// src/components/snippet/SnippetPage.tsx
import React from 'react';
import CodeSnippetGenerator from './CodeSnippetGenerator';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPuzzlePiece } from '@fortawesome/free-solid-svg-icons';

const SnippetPage: React.FC = () => {
  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>
          <div><FontAwesomeIcon icon={faPuzzlePiece} style={{color: "rgb(255, 0, 140)", border: "2px solid #fff", borderRadius: "20%", padding: "10px"}} /></div><span style={{color: "#fff"}}>Code</span> Snippet <span style={{color: "#fff"}}>Generator</span>
        </h1>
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
  fontSize: '1.5rem',
  color: '#ff0b85',
  marginBottom: '8px',
  fontWeight: '700',
};

const subtitleStyle: React.CSSProperties = {
  color: '#888',
  fontSize: '1.1rem',
};

export default SnippetPage;
