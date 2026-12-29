import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { AyOSPage } from './pages/AyOSPage';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AyOSPage />
  </StrictMode>,
);
