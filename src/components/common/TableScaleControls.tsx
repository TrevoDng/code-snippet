// src/components/common/TableScaleControls.tsx (Alternative version)
import React, { useState, useEffect } from 'react';

interface TableScaleControlsProps {
  scale: number;
  onScaleChange: (scale: number) => void;
  onAutoResize: () => void;
  isAutoResized: boolean;
  label?: string;
  showControls?: boolean;
}

const TableScaleControls: React.FC<TableScaleControlsProps> = ({
  scale,
  onScaleChange,
  onAutoResize,
  isAutoResized,
  label = 'Zoom:',
  showControls = true,
}) => {
  const [isMobile, setIsMobile] = useState<boolean>(window.innerWidth < 600);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 600);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!showControls) return null;

  // Generate zoom options for dropdown
  const zoomOptions = [30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 175, 200];

  return (
    <div style={containerStyle}>
      <span style={labelStyle}>{label}</span>
      <div style={controlsGroupStyle}>
        <button
          onClick={() => onScaleChange(Math.max(30, scale - 10))}
          style={buttonStyle}
          title="Zoom Out"
        >
          −
        </button>
        
        {isMobile ? (
          // Dropdown for mobile
          <select
            value={scale}
            onChange={(e) => onScaleChange(Number(e.target.value))}
            style={selectStyle}
          >
            {zoomOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}%
              </option>
            ))}
          </select>
        ) : (
          // Range slider for desktop
          <>
            <span style={scaleDisplayStyle}>{scale}%</span>
            <input
              className="size-range"
              type="range"
              min="30"
              max="200"
              value={scale}
              onChange={(e) => onScaleChange(Number(e.target.value))}
              style={rangeStyle}
            />
          </>
        )}
        
        <button
          onClick={() => onScaleChange(Math.min(200, scale + 10))}
          style={buttonStyle}
          title="Zoom In"
        >
          +
        </button>
        <button
          onClick={onAutoResize}
          style={{
            ...buttonStyle,
            backgroundColor: isAutoResized ? '#ff0890de' : '#3d3d3d',
            color: '#fff',
          }}
          title="Auto-fit to screen"
        >
          Auto
        </button>
      </div>
    </div>
  );
};

// Updated styles
const containerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flexWrap: 'wrap',
  padding: '8px 12px',
  backgroundColor: '#252525',
  borderRadius: '8px',
  border: '1px solid #333',
  width: '100%',
  justifyContent: 'center',
};

const labelStyle: React.CSSProperties = {
  fontWeight: '600',
  color: '#aaa',
  fontSize: '13px',
  minWidth: '40px',
};

const controlsGroupStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  flexWrap: 'wrap',
  justifyContent: 'center',
  flex: 1,
};

const buttonStyle: React.CSSProperties = {
  padding: '4px 10px',
  border: '1px solid #444',
  borderRadius: '4px',
  backgroundColor: '#333',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: '500',
  transition: 'all 0.2s',
  color: '#ddd',
  minWidth: '28px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const scaleDisplayStyle: React.CSSProperties = {
  minWidth: '38px',
  textAlign: 'center',
  fontWeight: '600',
  color: '#fff',
  fontSize: '13px',
};

const rangeStyle: React.CSSProperties = {
  width: '100px',
  cursor: 'pointer',
  accentColor: '#d466ea',
};

const selectStyle: React.CSSProperties = {
  backgroundColor: '#333',
  color: '#fff',
  border: '1px solid #444',
  borderRadius: '4px',
  padding: '4px 8px',
  fontSize: '13px',
  cursor: 'pointer',
  minWidth: '60px',
};

export default TableScaleControls;