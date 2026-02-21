import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles.css'
import LocalAuthProvider from './contexts/LocalAuthProvider'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LocalAuthProvider>
        <App />
      </LocalAuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
