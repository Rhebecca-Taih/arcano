import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';
import './cos/casca.css';

createRoot(document.getElementById('raiz')).render(<App />);

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
