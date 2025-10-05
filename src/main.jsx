import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CounterClass from './CounterClass.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CounterClass />
  </StrictMode>,
)
