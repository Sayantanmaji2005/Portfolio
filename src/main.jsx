import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './print.css'
import App from './App.jsx'

// Enforce light mode exclusively across the portfolio
document.documentElement.classList.remove('dark');
document.documentElement.style.colorScheme = 'light';
try {
  localStorage.setItem('theme', 'light');
} catch {
  // ignore storage errors
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
