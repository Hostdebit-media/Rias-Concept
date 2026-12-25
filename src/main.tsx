import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

const root = document.getElementById('root');

if (!root) throw new Error('The application root element is missing.');

const hasLegacyHashRoute = window.location.hash.startsWith('#/');

if (root.hasChildNodes() && !hasLegacyHashRoute) {
  hydrateRoot(root, <App />);
} else {
  createRoot(root).render(<App />);
}
