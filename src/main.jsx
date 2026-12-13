import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import { GoogleOAuthProvider } from '@react-oauth/google'
import App from './App.jsx'
import './config/charts.config' // después de App: los gráficos ya están registrados

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || ''}>
      <App />
    </GoogleOAuthProvider>
  </StrictMode>,
)
