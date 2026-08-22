// src/hooks/useAutoScale.ts
import { useState, useCallback, useRef, useEffect } from 'react';

interface UseAutoScaleOptions {
  minScale?: number;
  maxScale?: number;
  defaultScale?: number;
  padding?: number;
}

export const useAutoScale = (options: UseAutoScaleOptions = {}) => {
  const {
    minScale = 30,
    maxScale = 200,
    defaultScale = 100,
    padding = 120,
  } = options;

  const [scale, setScale] = useState<number>(defaultScale);
  const [isAutoResized, setIsAutoResized] = useState<boolean>(false);
  const contentRef = useRef<HTMLDivElement>(null);

  const handleAutoResize = useCallback(() => {
    if (!contentRef.current) return;

    setTimeout(() => {
      const contentElement = contentRef.current;
      if (!contentElement) return;

      const containerWidth = window.innerWidth - padding;
      const contentWidth = contentElement.scrollWidth;

      if (contentWidth > containerWidth) {
        const optimalScale = Math.floor((containerWidth / contentWidth) * 100);
        const clampedScale = Math.max(minScale, Math.min(maxScale, optimalScale));
        setScale(clampedScale);
        setIsAutoResized(true);
      } else {
        setScale(defaultScale);
        setIsAutoResized(false);
      }
    }, 100);
  }, [defaultScale, maxScale, minScale, padding]);

  const handleScaleChange = useCallback((newScale: number) => {
    setScale(newScale);
    setIsAutoResized(false);
  }, []);

  // Auto-resize on mount and window resize
  useEffect(() => {
    handleAutoResize();
    const handleResize = () => handleAutoResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleAutoResize]);

  return {
    scale,
    isAutoResized,
    contentRef,
    handleAutoResize,
    handleScaleChange,
  };
};
