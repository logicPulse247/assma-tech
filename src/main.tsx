import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root') || document.getElementById('saiz-widget-container');

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>
  );
} else {
  console.error('[SAIZ Widget] No root element found. Please add a container with id="root" or id="saiz-widget-container"');
}
