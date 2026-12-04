import React from 'react';
import ReactDOM from 'react-dom/client';
import './styles/tokens.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/simulators.css';
import './styles/overrides.css';
import { App } from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
