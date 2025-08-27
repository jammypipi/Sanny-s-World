// theme.js
import React, { createContext, useContext } from 'react';

// src/theme.js

// A color palette inspired by your images.
export const theme = {
  colors: {
    primary: '#8c52ff',    // Vibrant purple from logo background
    secondary: '#ff7eb9',  // Bright pink from logo text
    accent: '#4fe4e4',     // Teal from "WORLD" text
    cardBg: 'rgba(255, 255, 255, 0.9)',
    cardBorder: 'rgba(255, 255, 255, 0.4)',
    textPrimary: '#333333',
    textHighlight: '#ff7eb9', // Same as secondary pink
  },
  fonts: {
    main: "'Nunito', sans-serif", // A friendly, rounded font
  },
};


const ThemeContext = createContext(theme);

export function ThemeProvider({ children }) {
  return (
    <ThemeContext.Provider value={theme}>
      <link
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&display=swap"
        rel="stylesheet"
      />
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}