import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './navbar/Nav.jsx'
import Footer from './footer/Footer.jsx'
import Home from './mainpage/Home.jsx'
import { Outlet } from 'react-router-dom'

function App() {


  return (
    <>
 <Nav />
<Outlet />
 <Footer />
    </>
  )
}

export default App
