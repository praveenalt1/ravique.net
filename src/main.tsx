import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import ProductPage from './pages/ProductPage';
import './index.css';

const pathname = window.location.pathname.replace(/\/+$/, '') || '/';

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    {pathname === '/product' ? <ProductPage /> : <App />}
  </React.StrictMode>
);

if (window.location.hash) {
  const targetId = window.location.hash.slice(1);
  requestAnimationFrame(() => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  });
}
