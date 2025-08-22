import React from 'react'
import LoginForm from './Components/Login'
import RegistrationForm from './Components/Register';
import Home from './Components/Home';
import Profile from './Components/Profile';
import "./App.css"
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
function App() {
  return (
    <BrowserRouter>
    <Routes>
     <Route path='/' element={<Home/>}/>
     <Route path='/login' element={<LoginForm/>}></Route>
     <Route path='/register' element={<RegistrationForm/>}/>
     <Route path='/profile' element={<Profile/>}/>
    </Routes>
    </BrowserRouter>
   
  )
}

export default App
