import React from 'react'
import { useNavigate } from 'react-router-dom'


const Navbar = (props) => {

const navigate=useNavigate()

  return (
    <nav className="bg-blue-500 text-white h-16 flex items-center">
      <ul className="flex justify-evenly items-center w-full">
        
        <li className="relative cursor-pointer group">
          Home
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
        </li>

        <li className="relative cursor-pointer group">
          Shopping
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
        </li>

        <li className="relative cursor-pointer group">
          Contact
          <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full"></span>
        </li>

        <button onClick={()=>navigate('/user')} className="bg-white text-blue-500 px-4 py-1 rounded-md hover:bg-blue-100 transition">
          User
        </button>

        <button onClick={()=>navigate('/admin')} className="bg-white text-blue-500 px-4 py-1 rounded-md hover:bg-blue-100 transition">
          Admin
        </button>

      </ul>
    </nav>
  )
}

export default Navbar