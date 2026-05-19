import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { LanguageProvider } from './i18n/LanguageContext';
import App from './App';
import './index.css';

// Vite sets import.meta.env.BASE_URL at build time
// In dev it's '/', in production (GitHub Pages) it's '/idphoto/'
const baseUrl = import.meta.env.BASE_URL;
const basename = baseUrl === '/' ? undefined : baseUrl.replace(/\/$/, '');

// Read initial language from the static HTML (set by prerender script)
const rootEl = document.getElementById('root');
let initialEntries = undefined;

if (rootEl) {
  const ppData = window.__PASSPORTMAKER__;
  const lang = ppData?.lang || rootEl.getAttribute('data-language') || 'en';
  const route = ppData?.route || rootEl.getAttribute('data-route');

  if (route) {
    // Strip the basename to get the React Router path
    initialEntries = basename
      ? [route.replace(basename, '') || '/']
      : [route];
  } else {
    initialEntries = [`/${lang}`];
  }
}

// Sync URL: on initial load from a static page, ensure the browser URL
// matches the content (important for GitHub Pages where 404.html may redirect)
if (initialEntries && window.location.pathname !== `${basename || ''}${initialEntries[0]}`) {
  // Only correct if we loaded from a static page that knows the route
  if (window.__PASSPORTMAKER__?.route) {
    window.history.replaceState(null, '', window.__PASSPORTMAKER__.route);
  }
}

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <BrowserRouter basename={basename}>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>
);
