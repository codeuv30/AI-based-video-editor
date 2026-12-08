import React, { createContext } from 'react';

export const ColorContext = createContext(null);

export const ColorContextProvider = ({ children }) => {
  const colors = {
    background: { value: '#0e110f' },
    surfaceSecondary: { value: '#141a16' },
    surface: { value: '#1a211c' },
    surfaceElevated: { value: '#222a24' },
    onSurface: { value: '#f2f5f1' },
    onSurfaceVariant: { value: '#aab5aa' },
    onSurfaceMuted: { value: '#7d897e' },
    primary: { value: '#9ac7a4' },
    onPrimary: { value: '#101611' },
    primaryHover: { value: '#b1d7b8' },
    primaryContainer: { value: '#24372a' },
    onPrimaryContainer: { value: '#d0e8d2' },
    outline: { value: '#303b33' },
    outlineSubtle: { value: '#252e27' },
    outlineStrong: { value: '#526255' },
    error: { value: '#e58b87' },
    success: { value: '#91c99a' },
    warning: { value: '#d9b276' },
    clipVideo: { value: '#31533d' },
    clipOverlay: { value: '#304856' },
    clipCaption: { value: '#66502d' },
    clipAudio: { value: '#315744' },
    clipMusic: { value: '#2d4e5e' },
    clipSfx: { value: '#60413a' },
  };

  const cssVars = Object.fromEntries(
    Object.entries(colors).map(([key, color]) => [`--${key}`, color.value]),
  );

  return (
    <ColorContext.Provider value={colors}>
      <div style={cssVars} className="app-root">
        {children}
      </div>
    </ColorContext.Provider>
  );
};
