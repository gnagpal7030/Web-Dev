import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <h1 className='color-red'>If we add 2 and 2, the result is {2 + 2}</h1> */}
  </StrictMode>,
)
