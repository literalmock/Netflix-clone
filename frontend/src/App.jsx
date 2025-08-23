import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/homepage/HomePage'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/homepage/LoginPage'
import Authscreen from './pages/homepage/Authscreen'
import {Toaster} from 'react-hot-toast' 
function App() {
  const [count, setCount] = useState(0)

  return (
     <>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<Authscreen />} />
          <Route path="/signup" element={<SignupPage />} />
        </Routes>
        <Toaster />
     </> 
  )
}

export default App
