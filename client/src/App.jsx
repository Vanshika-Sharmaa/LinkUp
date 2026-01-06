import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Profile from './pages/Profile'

function App() {
  return (
    <div className="bg-[url('/bgimg.jpg')] bg-no-repeat bg-center bg-cover min-h-screen">
      <div className='min-h-screen bg-cover bg-center backdrop-blur-2xl'>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/login' element={<Login />} />
        <Route path='/profile' element={<Profile />} />
      </Routes>
      </div>
    </div>
  )
}

export default App
