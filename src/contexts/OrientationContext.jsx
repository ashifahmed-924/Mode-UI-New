import { createContext, useContext } from 'react';
import { useOrientation } from '../hooks/useOrientation';

const OrientationContext = createContext(null);

export function OrientationProvider({ children }) {
  const orientation = useOrientation();

  return (
    <OrientationContext.Provider value={orientation}>
      <div 
        className={`
          ${orientation.isLandscape ? 'landscape' : 'portrait'}
          ${orientation.deviceType === 'mobile' ? 'device-mobile' : ''}
          ${orientation.deviceType === 'tablet' ? 'device-tablet' : ''}
          ${orientation.deviceType === 'desktop' ? 'device-desktop' : ''}
        `}
      >
        {children}
      </div>
    </OrientationContext.Provider>
  );
}

export function useOrientationContext() {
  const context = useContext(OrientationContext);
  if (!context) {
    throw new Error('useOrientationContext must be used within OrientationProvider');
  }
  return context;
}

