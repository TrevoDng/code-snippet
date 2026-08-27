// src/components/snippet/CodeSnippetGenerator.tsx
import React, { useState, useEffect, useRef } from 'react';
import Prism from 'prismjs';
import DownloadPreview from './DownloadPreview';
import { LANGUAGES } from '../../types';

// Import Prism languages
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-typescript';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-java';
import 'prismjs/components/prism-c';
import 'prismjs/components/prism-cpp';
import 'prismjs/components/prism-markup-templating';
import 'prismjs/components/prism-php';
import 'prismjs/components/prism-ruby';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-markup';
import 'prismjs/components/prism-sql';
import 'prismjs/components/prism-csharp';
import 'prismjs/components/prism-go';
import 'prismjs/components/prism-rust';
import 'prismjs/components/prism-swift';

// Import Prism styles
import 'prismjs/themes/prism-tomorrow.css';
import 'prismjs/plugins/line-numbers/prism-line-numbers.css';
import 'prismjs/plugins/line-numbers/prism-line-numbers';

// Default code
const DEFAULT_CODE = `// JavaScript Example
function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

// Generate first 10 numbers
const sequence = Array.from({ length: 10 }, (_, i) => fibonacci(i));
console.log('Fibonacci:', sequence);`;

const CodeSnippetGenerator: React.FC = () => {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [language, setLanguage] = useState('javascript');
  const [fileName, setFileName] = useState('main.js');
  const [highlightedCode, setHighlightedCode] = useState('');
  const [showDownloadPreview, setShowDownloadPreview] = useState(false);
  const codeRef = useRef<HTMLPreElement>(null);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const highlightRef = useRef<HTMLDivElement>(null);

  // Update file name when language changes
  useEffect(() => {
    const lang = LANGUAGES.find(l => l.value === language);
    if (lang) {
      const baseName = fileName.replace(/\.[^.]+$/, '');
      setFileName(`${baseName || 'main'}.${lang.extension}`);
    }
  }, [language]);

  // Highlight code when it changes
  useEffect(() => {
    try {
      const grammar = Prism.languages[language] || Prism.languages.javascript;
      const highlighted = Prism.highlight(code, grammar, language);
      setHighlightedCode(highlighted);
      
      // Update the highlight overlay
      if (highlightRef.current) {
        highlightRef.current.innerHTML = highlighted;
      }
    } catch (error) {
      console.error('Error highlighting code:', error);
      setHighlightedCode(code);
    }
  }, [code, language]);

  // Sync scroll between textarea and highlight overlay
  useEffect(() => {
    const textarea = editorRef.current;
    const highlight = highlightRef.current;
    
    if (textarea && highlight) {
      const handleScroll = () => {
        highlight.scrollTop = textarea.scrollTop;
        highlight.scrollLeft = textarea.scrollLeft;
      };
      
      textarea.addEventListener('scroll', handleScroll);
      return () => textarea.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCode(e.target.value);
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value);
  };

  const handleFileNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileName(e.target.value);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code);
      alert('✅ Code copied to clipboard!');
    } catch (error) {
      console.error('Failed to copy:', error);
      alert('❌ Failed to copy code');
    }
  };

  const handleDownload = () => {
    setShowDownloadPreview(true);
  };

  const handleClosePreview = () => {
    setShowDownloadPreview(false);
  };

  return (
    <div style={containerStyle}>
      <div style={generatorBoxStyle}>
        {/* Input Section */}
        <div style={inputSectionStyle}>
          <div style={formGroupStyle}>
            <label style={labelStyle}>Programming Language</label>
            <select
              value={language}
              onChange={handleLanguageChange}
              style={selectStyle}
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.value} value={lang.value}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>File Name</label>
            <input
              type="text"
              value={fileName}
              onChange={handleFileNameChange}
              style={inputStyle}
              placeholder="e.g., main.js"
            />
          </div>

          <div style={formGroupStyle}>
            <label style={labelStyle}>Your Code</label>
            <div style={editorWrapperStyle}>
              {/* Highlight overlay - shows colored code */}
              <div
                ref={highlightRef}
                style={highlightOverlayStyle}
                className={`language-${language}`}
              />
              {/* Textarea - user types here */}
              <textarea
                ref={editorRef}
                value={code}
                onChange={handleCodeChange}
                style={editorTextareaStyle}
                placeholder="Paste your code here..."
                rows={12}
                spellCheck={false}
              />
            </div>
          </div>

          <div style={buttonGroupStyle}>
            <button onClick={copyToClipboard} style={{ ...buttonStyle, backgroundColor: '#d800b4' }}>
              📋 Copy
            </button>
            <button onClick={handleDownload} style={{ ...buttonStyle, backgroundColor: '#772d8a' }}>
              📥 Download
            </button>
          </div>
        </div>

        {/* Output Section */}
        <div style={outputSectionStyle}>
          <div style={codeHeaderStyle}>
            <div style={codeTitleStyle}>
              <span style={fileNameDisplayStyle}>{fileName}</span>
              <span style={languageLabelStyle}>
                {LANGUAGES.find(l => l.value === language)?.label || language}
              </span>
            </div>
          </div>
          <div style={codeDisplayStyle}>
            <pre style={preStyle} ref={codeRef}>
              <code
                className={`language-${language} line-numbers`}
                style={codeOutputStyle}
                dangerouslySetInnerHTML={{ __html: highlightedCode }}
              />
            </pre>
          </div>
        </div>
      </div>

      {/* Download Preview Modal */}
      {showDownloadPreview && (
        <DownloadPreview
          code={highlightedCode}
          language={language}
          fileName={fileName}
          onClose={handleClosePreview}
        />
      )}
    </div>
  );
};

// ─── Styles ──────────────────────────────────────────────

const containerStyle: React.CSSProperties = {
  padding: '20px',
  minHeight: '100vh',
  backgroundColor: '#1a1a1a',
};

const generatorBoxStyle: React.CSSProperties = {
  display: 'flex',
  gap: '30px',
  flexWrap: 'wrap',
  maxWidth: '1400px',
  margin: '0 auto',
};

const inputSectionStyle: React.CSSProperties = {
  flex: 1,
  minWidth: '350px',
  backgroundColor: '#252525',
  borderRadius: '12px',
  padding: '25px',
  border: '1px solid #333',
};

const outputSectionStyle: React.CSSProperties = {
  flex: 1.5,
  minWidth: '350px',
  backgroundColor: '#1e1e1e',
  borderRadius: '12px',
  overflow: 'hidden',
  border: '1px solid #333',
  display: 'flex',
  flexDirection: 'column',
};

const formGroupStyle: React.CSSProperties = {
  marginBottom: '16px',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  marginBottom: '6px',
  fontWeight: '600',
  color: '#ccc',
  fontSize: '14px',
};

const selectStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid #444',
  borderRadius: '8px',
  fontSize: '14px',
  backgroundColor: '#1a1a1a',
  color: '#eee',
  transition: 'border-color 0.3s',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '10px 12px',
  border: '1px solid #444',
  borderRadius: '8px',
  fontSize: '14px',
  backgroundColor: '#1a1a1a',
  color: '#eee',
  transition: 'border-color 0.3s',
};

// ─── Editor styles ────────────────────────────────────────

const editorWrapperStyle: React.CSSProperties = {
  position: 'relative',
  borderRadius: '8px',
  overflow: 'hidden',
  border: '1px solid #444',
  backgroundColor: '#1a1a1a',
  minHeight: '200px',
};

const highlightOverlayStyle: React.CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  padding: '12px 14px',
  fontFamily: '"Cascadia Code", "Fira Code", "Consolas", monospace',
  fontSize: '13px',
  lineHeight: '1.6',
  color: '#d4d4d4',
  whiteSpace: 'pre-wrap',
  wordWrap: 'break-word',
  overflow: 'auto',
  pointerEvents: 'none',
  backgroundColor: '#1a1a1a',
  zIndex: 1,
};

const editorTextareaStyle: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  minHeight: '200px',
  padding: '12px 14px',
  fontFamily: '"Cascadia Code", "Fira Code", "Consolas", monospace',
  fontSize: '13px',
  lineHeight: '1.6',
  color: 'transparent',
  backgroundColor: 'transparent',
  border: 'none',
  outline: 'none',
  resize: 'vertical',
  zIndex: 2,
  caretColor: '#d4d4d4',
  overflow: 'auto',
};

const buttonGroupStyle: React.CSSProperties = {
  display: 'flex',
  gap: '10px',
  flexWrap: 'wrap',
  marginTop: '8px',
};

const buttonStyle: React.CSSProperties = {
  flex: 1,
  minWidth: '80px',
  padding: '10px 16px',
  border: 'none',
  borderRadius: '8px',
  color: 'white',
  fontSize: '14px',
  fontWeight: '600',
  cursor: 'pointer',
  transition: 'all 0.3s',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '6px',
};

const codeHeaderStyle: React.CSSProperties = {
  backgroundColor: '#252525',
  padding: '12px 20px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderBottom: '1px solid #333',
  flexShrink: 0,
};

const codeTitleStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
};

const fileNameDisplayStyle: React.CSSProperties = {
  color: '#fff',
  fontWeight: '600',
  fontSize: '14px',
};

const languageLabelStyle: React.CSSProperties = {
  backgroundColor: '#333',
  color: '#aaa',
  padding: '2px 10px',
  borderRadius: '4px',
  fontSize: '11px',
  fontWeight: '600',
  textTransform: 'uppercase',
};

const codeDisplayStyle: React.CSSProperties = {
  padding: '20px',
  overflow: 'auto',
  flex: 1,
  maxHeight: '500px',
};

const preStyle: React.CSSProperties = {
  margin: 0,
  background: 'transparent',
};

const codeOutputStyle: React.CSSProperties = {
  fontSize: '14px',
  lineHeight: '1.7',
  fontFamily: '"Cascadia Code", "Fira Code", "Consolas", monospace',
};

export default CodeSnippetGenerator;
