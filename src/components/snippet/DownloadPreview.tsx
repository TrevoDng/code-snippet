// src/components/snippet/DownloadPreview.tsx
import React, { useRef, useState, useCallback, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import TableScaleControls from '../common/TableScaleControls';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPanorama } from '@fortawesome/free-solid-svg-icons/faPanorama';
import { faFilePdf } from '@fortawesome/free-solid-svg-icons/faFilePdf';
import { faFileDownload } from '@fortawesome/free-solid-svg-icons/faFileDownload';

interface DownloadPreviewProps {
  code: string;
  language: string;
  fileName: string;
  onClose: () => void;
}

const DownloadPreview: React.FC<DownloadPreviewProps> = ({
  code,
  language,
  fileName,
  onClose,
}) => {
  const captureRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number>(100);
  const [isAutoResized, setIsAutoResized] = useState<boolean>(false);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  // Auto-resize function
  const handleAutoResize = useCallback(() => {
    if (!contentRef.current) return;

    setTimeout(() => {
      const contentElement = contentRef.current;
      if (!contentElement) return;

      const containerWidth = window.innerWidth - 120;
      const contentWidth = contentElement.scrollWidth;

      if (contentWidth > containerWidth) {
        const optimalScale = Math.floor((containerWidth / contentWidth) * 100);
        const clampedScale = Math.max(30, Math.min(200, optimalScale));
        setScale(clampedScale);
        setIsAutoResized(true);
      } else {
        setScale(100);
        setIsAutoResized(false);
      }
    }, 100);
  }, []);

  useEffect(() => {
    handleAutoResize();
  }, [handleAutoResize]);

  const handleScaleChange = useCallback((newScale: number) => {
    setScale(newScale);
    setIsAutoResized(false);
  }, []);

  // Download as Image
  const handleDownloadImage = useCallback(async () => {
    if (!captureRef.current) return;

    setIsGenerating(true);

    try {
      const captureElement = captureRef.current;

      const originalHeight = captureElement.style.height;
      const originalOverflow = captureElement.style.overflow;
      const originalMaxHeight = captureElement.style.maxHeight;

      captureElement.style.height = 'auto';
      captureElement.style.overflow = 'visible';
      captureElement.style.maxHeight = 'none';

      await new Promise(resolve => setTimeout(resolve, 200));

      const canvas = await html2canvas(captureElement, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#1e1e1e',
        width: captureElement.scrollWidth,
        height: captureElement.scrollHeight,
        windowWidth: captureElement.scrollWidth,
        windowHeight: captureElement.scrollHeight,
        scrollX: 0,
        scrollY: 0,
        onclone: (clonedDoc) => {
          const clonedElement = clonedDoc.getElementById('download-capture-content');
          if (clonedElement) {
            clonedElement.style.height = 'auto';
            clonedElement.style.overflow = 'visible';
            clonedElement.style.maxHeight = 'none';
          }
        }
      });

      captureElement.style.height = originalHeight;
      captureElement.style.overflow = originalOverflow;
      captureElement.style.maxHeight = originalMaxHeight;

      const link = document.createElement('a');
      link.download = `${fileName.replace(/\.[^.]+$/, '')}_snippet.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

    } catch (error) {
      console.error('Image generation failed:', error);
      alert('Failed to generate image. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [fileName]);

  // Download as PDF
  const handleDownloadPdf = useCallback(async () => {
    if (!captureRef.current) return;

    setIsGenerating(true);

    try {
      const captureElement = captureRef.current;

      const originalHeight = captureElement.style.height;
      const originalOverflow = captureElement.style.overflow;
      const originalMaxHeight = captureElement.style.maxHeight;

      captureElement.style.height = 'auto';
      captureElement.style.overflow = 'visible';
      captureElement.style.maxHeight = 'none';

      await new Promise(resolve => setTimeout(resolve, 200));

      const width = captureElement.scrollWidth;
      const height = captureElement.scrollHeight;

      const canvas = await html2canvas(captureElement, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#1e1e1e',
        width: width,
        height: height,
        windowWidth: width,
        windowHeight: height,
        scrollX: 0,
        scrollY: 0,
        onclone: (clonedDoc) => {
          const clonedElement = clonedDoc.getElementById('download-capture-content');
          if (clonedElement) {
            clonedElement.style.height = 'auto';
            clonedElement.style.overflow = 'visible';
            clonedElement.style.maxHeight = 'none';
          }
        }
      });

      captureElement.style.height = originalHeight;
      captureElement.style.overflow = originalOverflow;
      captureElement.style.maxHeight = originalMaxHeight;

      const pdf = new jsPDF({
        orientation: width > height ? 'landscape' : 'portrait',
        unit: 'px',
        format: [canvas.width, canvas.height],
      });

      pdf.addImage(
        canvas.toDataURL('image/png'),
        'PNG',
        0,
        0,
        canvas.width,
        canvas.height,
        undefined,
        'FAST'
      );

      pdf.save(`${fileName.replace(/\.[^.]+$/, '')}_snippet.pdf`);

    } catch (error) {
      console.error('PDF generation failed:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  }, [fileName]);

  return (
    <div style={modalOverlayStyle} onClick={onClose}>
      <div style={modalContentStyle} onClick={(e) => e.stopPropagation()}>
        {/* Controls */}
        <div style={controlsStyle}>
          <h3 style={modalTitleStyle}><FontAwesomeIcon icon={faFileDownload} style={{color: "rgba(255, 0, 140, 0.77)",}} /> Download Preview</h3>
          <div style={buttonGroupStyle}>
            <button onClick={onClose} style={closeButtonStyle}>
              ✕ Close
            </button>
            <button
              onClick={handleDownloadImage}
              style={{ ...buttonStyle, backgroundColor: '#2d3748' }}
              disabled={isGenerating}
            >
              {isGenerating ? (
                '⏳ Generating...'
              ) : (
                <>
                  <FontAwesomeIcon
                    icon={faPanorama}
                    style={{ color: 'rgb(177, 151, 252)' }}
                  />
                  {' '}
                  Image
                </>
              )}
            </button>
            <button
              onClick={handleDownloadPdf}
              style={{ ...buttonStyle, backgroundColor: '#dc3545' }}
              disabled={isGenerating}
            >
              {isGenerating ? (
                '⏳ Generating...'
              ) : (
                <>
                  <FontAwesomeIcon
                    icon={faFilePdf}
                    style={{ color: 'rgb(255, 255, 255)' }}
                  />
                  {' '}
                  PDF
                </>
              )}
            </button>
          </div>

          <TableScaleControls
            scale={scale}
            onScaleChange={handleScaleChange}
            onAutoResize={handleAutoResize}
            isAutoResized={isAutoResized}
            label="Zoom:"
          />
        </div>

        {/* Preview Content */}
        <div
          id="download-capture-content"
          ref={captureRef}
          style={{
            ...previewContentStyle,
            height: 'auto',
            overflow: 'visible',
            maxHeight: 'none',
          }}
        >
          <div style={headerStyle}>
            <span style={headerFileNameStyle}>{fileName}</span>
            <span style={headerLanguageStyle}>
              {language.charAt(0).toUpperCase() + language.slice(1)}
            </span>
          </div>

          <div
            ref={contentRef}
            style={{
              transform: `scale(${scale / 100})`,
              transformOrigin: 'top left',
              width: `${100 / (scale / 100)}%`,
              transition: 'transform 0.3s ease',
              overflow: 'visible',
              padding: '20px',
            }}
          >
            <pre style={preStyle}>
              <code
                className={`language-${language}`}
                style={codeStyle}
                dangerouslySetInnerHTML={{ __html: code }}
              />
            </pre>
          </div>

          {/* Footer */}
          <div style={footerStyle}>
            <hr style={footerDividerStyle} />
            <div style={footerContentStyle}>
              <span style={footerNameStyle}>Code Snippet Generator</span>
              <span style={footerDividerTextStyle}>|</span>
              <span style={footerCompanyStyle}>by Trevor</span>
              <span style={footerDividerTextStyle}>|</span>
              <a
                href="https://github.com/treor/code-snippet"
                target="_blank"
                rel="noopener noreferrer"
                style={footerLinkStyle}
              >
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Styles
const modalOverlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0,0,0,0.8)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  zIndex: 1000,
  padding: '20px',
};

const modalContentStyle: React.CSSProperties = {
  backgroundColor: '#1e1e1e',
  borderRadius: '12px',
  maxWidth: '95vw',
  width: '100%',
  maxHeight: '95vh',
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  border: '1px solid #333',
};

const controlsStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexWrap: 'wrap',
  gap: '12px',
  padding: '16px 24px',
  borderBottom: '1px solid #333',
  backgroundColor: '#252525',
  flexShrink: 0,
};

const modalTitleStyle: React.CSSProperties = {
  margin: 0,
  fontSize: '18px',
  color: 'rgb(255, 0, 140)',
};

const buttonGroupStyle: React.CSSProperties = {
  display: 'flex',
  gap: '8px',
};

const buttonStyle: React.CSSProperties = {
  padding: '8px 16px',
  borderRadius: '6px',
  border: 'none',
  color: 'white',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: '600',
  transition: 'all 0.2s',
};

const closeButtonStyle: React.CSSProperties = {
  ...buttonStyle,
  backgroundColor: '#5e1f37',
};

const previewContentStyle: React.CSSProperties = {
  padding: '0',
  backgroundColor: '#1e1e1e',
  width: '100%',
  overflow: 'auto',
  flex: 1,
};

const headerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 24px',
  backgroundColor: '#252525',
  borderBottom: '1px solid #333',
};

const headerFileNameStyle: React.CSSProperties = {
  color: '#fff',
  fontWeight: '600',
  fontSize: '14px',
};

const headerLanguageStyle: React.CSSProperties = {
  backgroundColor: '#333',
  color: '#aaa',
  padding: '2px 12px',
  borderRadius: '4px',
  fontSize: '11px',
  fontWeight: '600',
  textTransform: 'uppercase',
};

const preStyle: React.CSSProperties = {
  margin: 0,
  background: 'transparent',
  overflow: 'visible',
};

const codeStyle: React.CSSProperties = {
  fontSize: '14px',
  lineHeight: '1.7',
  fontFamily: '"Cascadia Code", "Fira Code", "Consolas", monospace',
  whiteSpace: 'pre-wrap',
  wordWrap: 'break-word',
  overflowWrap: 'break-word',
};

// New styles for the footer
const footerStyle: React.CSSProperties = {
  padding: '16px 24px 12px 24px',
  backgroundColor: '#1a1a1a',
  borderTop: '1px solid #333',
  marginTop: '0px',
};

const footerDividerStyle: React.CSSProperties = {
  border: 'none',
  borderTop: '1px solid #444',
  margin: '0 0 12px 0',
  opacity: 0.6,
};

const footerContentStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '10px',
  flexWrap: 'wrap',
  fontSize: '13px',
  color: '#888',
};

const footerNameStyle: React.CSSProperties = {
  color: '#e0e0e0',
  fontWeight: '600',
};

const footerCompanyStyle: React.CSSProperties = {
  color: '#e0e0e0',
  fontWeight: '500',
};

const footerDividerTextStyle: React.CSSProperties = {
  color: '#555',
  fontWeight: '300',
};

const footerLinkStyle: React.CSSProperties = {
  color: '#64b5f6',
  textDecoration: 'none',
  fontWeight: '500',
  transition: 'color 0.2s',
  ':hover': {
    color: '#90caf9',
    textDecoration: 'underline',
  },
};

export default DownloadPreview;