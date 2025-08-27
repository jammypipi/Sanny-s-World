// src/App.js

import React from 'react';
import LandingPage from './LandingPage';
import { theme } from './theme'; // 1. Import your theme object
import { ThemeProvider as StyledThemeProvider } from 'styled-components'; // 2. Import the ThemeProvider from styled-components

function App() {
  return (
    // 3. Wrap your component tree with it, passing your theme to the `theme` prop
    <StyledThemeProvider theme={theme}>
      <LandingPage />
    </StyledThemeProvider>
  );
}

export default App;