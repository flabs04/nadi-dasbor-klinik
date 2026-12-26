import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import '@fontsource-variable/outfit';
import './styles/main.css';
import './styles/shell.css';
import './styles/theme.css';
import './styles/finance.css';

createRoot(document.getElementById('root')).render(<App />);
