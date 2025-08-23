import React from 'react'
import HomePage from './Homepage'
import LoginPage from './LoginPage'
import { useAuthStore } from '../../../store/authUser'
const Authscreen = () => {
  const {user} = useAuthStore();
  console.log("User in Authscreen:", user , !!user);
  return (
  <> 
  {user ? <HomePage /> : <LoginPage /> }
  </>
  )
}

export default Authscreen
