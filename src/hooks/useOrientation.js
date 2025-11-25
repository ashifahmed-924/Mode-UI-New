import { useState, useEffect } from 'react';

/**
 * Custom hook to detect device orientation and screen size
 * Returns orientation type and device category for responsive design
 */
export function useOrientation() {
  const [orientation, setOrientation] = useState('portrait');
  const [deviceType, setDeviceType] = useState('mobile');
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    const updateOrientation = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // Determine orientation
      const isLandscape = width > height;
      setOrientation(isLandscape ? 'landscape' : 'portrait');
      
      // Update window size
      setWindowSize({ width, height });
      
      // Determine device type based on width and orientation
      // Mobile: < 768px in portrait, < 1024px in landscape
      // Tablet: 768px - 1023px in portrait, 1024px - 1279px in landscape
      // Desktop: >= 1024px in portrait, >= 1280px in landscape
      
      if (isLandscape) {
        // Landscape mode - adjust breakpoints for rotation
        if (width < 1024) {
          setDeviceType('mobile'); // Mobile in landscape shows tablet view
        } else if (width < 1280) {
          setDeviceType('tablet'); // Tablet in landscape shows desktop view
        } else {
          setDeviceType('desktop');
        }
      } else {
        // Portrait mode - standard breakpoints
        if (width < 768) {
          setDeviceType('mobile');
        } else if (width < 1024) {
          setDeviceType('tablet');
        } else {
          setDeviceType('desktop');
        }
      }
    };

    // Initial call
    updateOrientation();

    // Listen for resize and orientation changes
    window.addEventListener('resize', updateOrientation);
    window.addEventListener('orientationchange', updateOrientation);
    
    // Use matchMedia for more reliable orientation detection
    const mediaQuery = window.matchMedia('(orientation: landscape)');
    const handleMediaChange = () => updateOrientation();
    mediaQuery.addEventListener('change', handleMediaChange);

    return () => {
      window.removeEventListener('resize', updateOrientation);
      window.removeEventListener('orientationchange', updateOrientation);
      mediaQuery.removeEventListener('change', handleMediaChange);
    };
  }, []);

  return {
    orientation,
    deviceType,
    windowSize,
    isMobile: deviceType === 'mobile',
    isTablet: deviceType === 'tablet',
    isDesktop: deviceType === 'desktop',
    isLandscape: orientation === 'landscape',
    isPortrait: orientation === 'portrait',
  };
}

