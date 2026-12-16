import React, { createContext, useContext, useState } from 'react';

export const themes = {
  synthwave: {
    id: 'synthwave',
    label: 'Synthwave',
    gradient: 'from-pink-600 to-purple-600',
    text: 'text-pink-400',
    button: 'bg-gradient-to-r from-pink-600 to-purple-600',
    svg: ['#db2777', '#9333ea'],
    showDots: false
  },
  ocean: {
    id: 'ocean',
    label: 'Ocean',
    gradient: 'from-blue-400 to-purple-400',
    text: 'text-white',
    button: 'bg-gradient-to-r from-blue-600 to-purple-600',
    svg: ['#bae6fd', '#38bdf8'],
    showDots: true
  }
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('synthwave');

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeStyles: themes[theme] }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
