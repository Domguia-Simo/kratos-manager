import { useState } from 'react'
import { BrowserRouter ,Routes ,Route  ,Navigate } from 'react-router-dom'
import Index from './pages/auths/_index.jsx'
import AuthLayout from './layouts/AuthLayouts.jsx'
import OTP from './pages/auths/otp.jsx'
import Login from './pages/auths/login.jsx'


function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        {/* <Route path='/' element={<LandingPage/>} /> */}
        <Route path='/' element={<AuthLayout/>}>
          <Route index path='' element={<Index/>} />
          <Route index path='login' element={<Login/>} />
          <Route index path='otp' element={<OTP/>} />

        </Route>

      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
