import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { RouterProvider } from 'react-router-dom'
import rounting from './routs/Rout.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={rounting} />
  </StrictMode>,
)
