import logo from './logo.svg';
import './App.css';
import Navbar from './components/home/Navbar';
import User from './components/home/User';
import Admin from './components/home/Admin';
import Footer from './components/home/Footer';
import { useState } from 'react';
import { Route, Routes } from 'react-router-dom';


function App() {
  const [isadmin,setAdmin]=useState(false)
  
  return (
    <div >
    <Navbar setAdmin={setAdmin}/>
    {/* {!isadmin ? <User/> : <Admin/>} */}

x    <Routes>
      <Route path='/user' element={<User/>}/>
      <Route path='/admin' element={<Admin/>}/>

     
    </Routes>
    <Footer/>
    </div>
  );
}

export default App;
