// src/main.jsx

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// -----------------------------------------------------------
// Application Entry Point
//
// createRoot finds the <div id="root"> in index.html and
// tells React to take control of everything inside it.
//
// StrictMode is a development-only wrapper that helps catch
// potential bugs by intentionally double-invoking certain
// functions. It has zero effect on production builds.
// -----------------------------------------------------------
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)