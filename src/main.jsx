/**
 * Main Entry Point
 * File ini adalah entry point aplikasi React
 */

import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

// Render React App ke HTML element dengan id="root"
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
