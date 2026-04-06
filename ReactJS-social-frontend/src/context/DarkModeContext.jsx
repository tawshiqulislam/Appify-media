/* eslint-disable react-refresh/only-export-components */
// ReactJS-social-frontend\src\context\DarkModeContext.jsx:
import { createContext, useState, useContext, useEffect } from 'react';

const DarkModeContext = createContext();

export const DarkModeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved === 'true';
  });

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    if (darkMode) {
      document.querySelector('._layout_main_wrapper')?.classList.add('_dark_wrapper');
    } else {
      document.querySelector('._layout_main_wrapper')?.classList.remove('_dark_wrapper');
    }
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);

  return (
    <DarkModeContext.Provider value={{ darkMode, toggleDarkMode }}>
      {children}
    </DarkModeContext.Provider>
  );
};

export const useDarkMode = () => useContext(DarkModeContext);
