import React, { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { ThemeContext } from './themeContext';

const Home = () => {
  const Navigate = useNavigate()
const { theme, toggleTheme } = useContext(ThemeContext);
             
  return (
    <div>
      <nav className={`${theme === "dark" ? "bg-gradient-to-r from-gray-900 to-black text-gray-300" : "bg-gradient-to-r from-[#f3e8ff] via-[#ede9fe] to-[#e0e7ff] text-[#3b2f5c]"} px-6 py-4 shadow-md border-b border-purple-200`}>
                                                          
        <div className="max-w-7xl mx-auto flex items-center justify-between">
                             
          <div className="text-2xl font-bold">
            <img
              className="h-[55px] w-[80px] rounded-xl border border-purple-200 shadow-sm hover:scale-105 transition duration-300"
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6pNEBaLh-OQPSDoYHH6xk03uT2N8fzJ4mgw&s"
              alt="shopping logo"
            />
          </div>

          <ul className="hidden md:flex space-x-10 font-medium text-lg">

            <li
              className="cursor-pointer hover:text-[#7c3aed] hover:scale-105 transition duration-300"
              onClick={() => Navigate('/')}
            >
              Home
            </li>

            <li
              className="cursor-pointer hover:text-[#7c3aed] hover:scale-105 transition duration-300"
              onClick={() => Navigate('/About')}
            >
              About
            </li>

            <li
              className="cursor-pointer hover:text-[#7c3aed] hover:scale-105 transition duration-300"
              onClick={() => Navigate('/Product')}
            >
              Product
            </li>

            <li
              className="cursor-pointer hover:text-[#7c3aed] hover:scale-105 transition duration-300"
              onClick={() => Navigate('/Cart')}
            >
              Cart
            </li>

            <li
              className="cursor-pointer  hover:scale-105 hover:text-[#7c3aed] hover:cursor-pointer transition-all duration-300"
              onClick={() => Navigate('/table')}
            >
              Contact
            </li>

            <li
              className="cursor-pointer hover:text-[#7c3aed] hover:scale-105 transition duration-300"
              onClick={() => Navigate('/Admin')}
            >
              Admin
            </li>
          <div className={`${theme === "dark" ? "relative flex items-center bg-gray-700 rounded-full w-32 h-10 p-1" : "relative flex items-center bg-purple-200 rounded-full w-32 h-10 p-1"}`}>

  <div
    className={`absolute top-1 left-1 h-8 w-14 rounded-full bg-white shadow-md transition-all duration-300 
    ${theme === "dark" ? "translate-x-[64px]" : "translate-x-0"}`}
  ></div>

  <button
    onClick={() => theme !== "light" && toggleTheme()}
    className="w-1/2 z-10 text-sm font-semibold"
  >
    Light
  </button>

  <button
    onClick={() => theme !== "dark" && toggleTheme()}
    className="w-1/2 z-10 text-sm font-semibold"
  >
    Dark
  </button>

</div>


          </ul>

        </div>
      </nav>
    </div>
  )
}

export default Home
