import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MovieProvider } from './context/MovieContext'
import { AuthProvider } from './context/AuthContext'
import { BookingProvider } from './context/BookingContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <BookingProvider>
        <MovieProvider>
          <App />
        </MovieProvider>
      </BookingProvider>
    </AuthProvider>
  </StrictMode>,
)
