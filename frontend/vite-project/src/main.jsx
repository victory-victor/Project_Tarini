import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import SmoothScrollWrapper from './common/SmoothScrollWrapper'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SmoothScrollWrapper>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </SmoothScrollWrapper>
  </StrictMode>,
)
