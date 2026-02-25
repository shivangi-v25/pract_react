import React from 'react'
import Welcome from './component/Welcome'
import "bootstrap/dist/css/bootstrap.min.css";
import UserCard from './component/UserCard';
import LoginStatus from './component/LoginStatus';
import {BrowserRouter,Routes,Route, Form} from 'react-router-dom';
import Navbar from './component/Navbar';
import Home from './component/Home';
import About from './component/About';
import Contact from './component/Contact';
import Register from './component/Register';
import Todolist from './component/Todolist';
import ProfileEditor from './component/ProfileEditor';
import FormData from './component/FormData';
const App = () => {
  return (
    <>

        <BrowserRouter>
        <Navbar/>
        <Routes>
        <Route path='/' element={<Home/>}></Route>
        <Route path='about' element={<About/>}></Route>
        <Route path='contactus' element={<Contact/>}></Route>
        <Route path='register' element={<Register/>}></Route>
        </Routes>
        </BrowserRouter>


      <Welcome/>
      <UserCard name="shivangi" email="abc@gmail.com"/>
      <LoginStatus isLoggedIn={true}/>
      <Todolist/>
      <ProfileEditor/>
<FormData/>
      
      
      


    </>
  )
}

export default App
