import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CustomCursor from './common/CustomCUrsor'
import DriverSignUp from './pages/DriverSignUp'
import DriverLogin from './pages/DriverLogin'
import Navbar from './pages/Navbar'
import PassengerSignup from './pages/PassengerSignup'
import PassengerLogin from './pages/PassengerLogin'
import BookRide from './pages/BookRide'
import DriverDashboard from './pages/DriverDashboard'

const App = () => {
  return (
    <div>
      <CustomCursor />
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/driver-signup' element={<DriverSignUp />}></Route>
        <Route path='/driver-login' element={<DriverLogin />}></Route>
        <Route path='/passenger-signup' element={<PassengerSignup />}></Route>
        <Route path='/passenger-login' element={<PassengerLogin />}></Route>
        <Route path='/book-ride' element={<BookRide />}></Route>
        <Route path='/driver' element={<DriverDashboard />}></Route>
      </Routes>
    </div>
  )
}

export default App
