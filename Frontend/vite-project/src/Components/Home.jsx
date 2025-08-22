import React from 'react'
import {useNavigate}from  'react-router-dom'
function Home() {
 const navigate = useNavigate()

 function loginroute(){
  navigate('/login')
 }
 
 function regroute(){
  navigate('/register')
 }
  return (
    <div className='home-1'>
      <div className='home'>
        <h1 className='mypage'>Welcome to My Page</h1>
        <button className='home-btn' onClick={loginroute}>Login</button>
        <button className='home-btn' onClick={regroute}>Register</button>
      </div>
    </div>
  )
}
export default Home

