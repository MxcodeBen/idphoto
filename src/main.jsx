import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import App from './App';
import './index.css';

// Read initial language from the static HTML (set by prerender script)
const rootEl = document.getElementById('root');
let initialEntries = ['/en'];

if (rootEl) {
  const langAttr = rootEl.getAttribute('data-language');
  const routeAttr = rootEl.getAttribute('data-route');

  // Also check window.__PASSPORTMAKER__ (more reliable)
  const ppData = window.__PASSPORTMAKER__;
  const lang = ppData?.lang || langAttr || 'en';
  const route = ppData?.route || routeAttr || `/${lang}`;

  initialEntries = [route];
}

// Before hydration: replace the current URL if we're on a static page
// This ensures the SPA router picks up the correct language-prefixed path
const currentPath = window.location.pathname;
const targetPath = initialEntries[0];
if (currentPath !== targetPath && currentPath !== '/') {
  window.history.replaceState(null, '', targetPath);
}

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>
);
