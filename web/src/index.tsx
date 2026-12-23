import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Renderiza os componentes em 'root'
createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
