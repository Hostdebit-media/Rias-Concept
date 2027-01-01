import React from 'react';
import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root');

if (!root) throw new Error('The application root element is missing.');

const hasLegacyHashRoute = window.location.hash.startsWith('#/');

// StrictMode (dev only) double-invokes effects/render to surface cleanup
// bugs in the Turnstile widget lifecycle and analytics injection.
if (root.hasChildNodes() && !hasLegacyHashRoute) {
  hydrateRoot(
    root,
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
} else {
  createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
}
