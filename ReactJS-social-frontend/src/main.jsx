import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { DarkModeProvider } from './context/DarkModeContext';
import ErrorBoundary from './components/ErrorBoundary';
import './index.css';
import App from './App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <DarkModeProvider>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </DarkModeProvider>
  </StrictMode>
);
