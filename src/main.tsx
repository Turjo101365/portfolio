import React from 'react';
import ReactDOM from 'react-dom/client';
import { loadLanguage } from './i18n';
import './index.css';

const start = async () => {
  await loadLanguage();
  const { App } = await import('./App');
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

start();
