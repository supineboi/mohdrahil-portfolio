import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import {
  getStoredPalettePreference, getStoredThemePreference, getSystemTheme,
} from './hooks/useTheme.js'
import './index.css'

const themePreference = getStoredThemePreference()
document.documentElement.dataset.theme =
  themePreference === 'system' ? getSystemTheme() : themePreference
document.documentElement.dataset.palette = getStoredPalettePreference()

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
