import React, { useState } from 'react'
import './Loader.css'

const Contact = () => {
  const [profiles,setProfiles] = useState([])
  const [id,setId] =useState("")
  const [name,setName] = useState("")
  const [email,setEmail] =useState("")
  const [number,setNumber] =useState("")
  const [address,setAddress]=useState("")
  const [massage,setMassage] =useState("")
  

  const dataHandler=(e)=>{
    e.preventDefault()

    let profile={
      id,
      name,
      email,
      number,
      massage,
      address
    }

    let setDetails=[...profiles, profile]
    setProfiles(setDetails)
    localStorage.setItem("profilesData", JSON.stringify(setDetails))

    setId("")
    setEmail("")
    setName("")
    setNumber("")
    setAddress("")
    setMassage("")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-10">
      
      <div className="max-w-5xl mx-auto bg-white p-10 rounded-3xl shadow flex gap-10">

        <h2 className="text-3xl font-bold text-center mb-10 text-white tracking-wide">
          Contact Us
        </h2>

        <form className="space-y-6" onSubmit={dataHandler}>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              ID
            </label>
            <input
              type="text"
              placeholder="Enter your ID"
              className="w-full bg-black border border-[#333] text-white px-4 py-2.5 rounded-lg focus:outline-none focus:border-[#ffd700] transition"
              value={id}
              onChange={(e) => setId(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              Name
            </label>
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full bg-black border border-[#333] text-white px-4 py-2.5 rounded-lg focus:outline-none focus:border-[#ffd700] transition"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full bg-black border border-[#333] text-white px-4 py-2.5 rounded-lg focus:outline-none focus:border-[#ffd700] transition"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              Phone
            </label>
            <input
              type="tel"
              placeholder="Enter your phone number"
              className="w-full bg-black border border-[#333] text-white px-4 py-2.5 rounded-lg focus:outline-none focus:border-[#ffd700] transition"
              value={number}
              onChange={(e) => setNumber(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              Address
            </label>
            <input
              type="text"
              placeholder="Enter your address"
              className="w-full bg-black border border-[#333] text-white px-4 py-2.5 rounded-lg focus:outline-none focus:border-[#ffd700] transition"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2 text-gray-400">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Write your message"
              className="w-full bg-black border border-[#333] text-white px-4 py-2.5 rounded-lg focus:outline-none focus:border-[#ffd700] transition resize-none"
              value={massage}
              onChange={(e) => setMassage(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#ffd700] text-black font-semibold py-2.5 rounded-lg hover:bg-[#e6c200] active:scale-[0.98] transition duration-300"
          >
            Submit
          </button>

        </form>
      </div>
    </div>
  )
}

export default Contact; 
