import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Website Console Counsel
console.log(
  "%c Al-Manzoor Education System %c",
  "background: #064e3b; color: #fff; font-size: 20px; font-weight: bold; padding: 10px; border-radius: 5px;",
  "background: transparent; color: #064e3b; font-size: 14px; font-weight: bold;"
);
console.log(
  "%c Welcome to the official website console. %c\n%c Authorized personnel only. %c",
  "color: #059669; font-weight: bold;",
  "",
  "color: #dc2626; font-weight: bold;",
  ""
);
