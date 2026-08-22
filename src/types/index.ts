// src/types/index.ts
export interface LanguageOption {
  value: string;
  label: string;
  extension: string;
}

export interface CodeSnippet {
  id?: string;
  title: string;
  code: string;
  language: string;
  fileName: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ScaleControlsProps {
  scale: number;
  onScaleChange: (scale: number) => void;
  onAutoResize: () => void;
  isAutoResized: boolean;
  label?: string;
  showControls?: boolean;
}
