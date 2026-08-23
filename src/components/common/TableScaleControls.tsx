// src/components/common/TableScaleControls.tsx
import React from 'react';
//@ts-ignore
import "./TableScaleControls.css";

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
  if (!showControls) return null;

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
        <span style={scaleDisplayStyle}>{scale}%</span>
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
        <input
	  className="size-range"
          type="range"
          min="30"
          max="200"
          value={scale}
          onChange={(e) => onScaleChange(Number(e.target.value))}
          style={rangeStyle}
        />
      </div>
    </div>
  );
};

const containerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  flexWrap: 'wrap',
  padding: '8px 16px',
  backgroundColor: '#252525',
  borderRadius: '8px',
  border: '1px solid #333',
};

const labelStyle: React.CSSProperties = {
  fontWeight: '600',
  color: '#aaa',
  fontSize: '13px',
};

const controlsGroupStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
};

const buttonStyle: React.CSSProperties = {
  padding: '4px 12px',
  border: '1px solid #444',
  borderRadius: '4px',
  backgroundColor: '#333',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: '500',
  transition: 'all 0.2s',
  color: '#ddd',
  minWidth: '32px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const scaleDisplayStyle: React.CSSProperties = {
  minWidth: '45px',
  textAlign: 'center',
  fontWeight: '600',
  color: '#fff',
  fontSize: '14px',
};

const rangeStyle: React.CSSProperties = {
  width: '100px',
  cursor: 'pointer',
  accentColor: '#d466ea',
};

export default TableScaleControls;
