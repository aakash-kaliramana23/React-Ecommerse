import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const FormData = () => {

  const navigate = useNavigate()
  const [formTable, setFormTable] = useState([])

  useEffect(() => {
    let data = localStorage.getItem("profilesData") || "[]"
    let parsedData = JSON.parse(data)
    setFormTable(parsedData)
  }, [])

  return (
    <div className='min-h-screen bg-gradient-to-br from-purple-100 to-pink-100 p-10'>
      
      <div className='flex justify-center gap-4 py-6 bg-[#ede9fe] rounded-xl shadow-lg'>

        <button
          className='bg-[#b8a2ff] text-white px-6 py-2 rounded-xl 
          hover:bg-[#a48df0] transition duration-300'
          onClick={() => navigate('/table')}
        >
          Message
        </button>

        <button
          className='bg-white border border-[#b8a2ff] text-[#7c6cff] px-6 py-2 rounded-xl 
          hover:bg-[#f0ebff] transition duration-300'
          onClick={() => navigate('/Contact')}
        >
          Form
        </button>

      </div>

      <div className="overflow-x-auto rounded-2xl shadow-lg bg-white mt-8 p-6">
        <table className="min-w-full text-sm">

          <thead className="bg-[#e0d7ff] text-[#5b4cc4]">
            <tr>
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Name</th>
              <th className="px-6 py-3">Email</th>
              <th className="px-6 py-3">Address</th>
              <th className="px-6 py-3">Number</th>
              <th className="px-6 py-3">Message</th>
            </tr>
          </thead>

          <tbody className="text-center text-gray-600">

            {formTable.length === 0 ? (
              <tr>
                <td colSpan="6" className="py-8 text-gray-400">
                  No messages available.
                </td>
              </tr>
            ) : (
              formTable.map((item, index) => (
                <tr
                  key={index}
                  className="hover:bg-[#f5f3ff] transition duration-300"
                >
                  <td className="px-6 py-3 border-t">{item.id}</td>
                  <td className="px-6 py-3 border-t">{item.name}</td>
                  <td className="px-6 py-3 border-t">{item.email}</td>
                  <td className="px-6 py-3 border-t">{item.address}</td>
                  <td className="px-6 py-3 border-t">{item.number}</td>
                  <td className="px-6 py-3 border-t">{item.massage}</td>
                </tr>
              ))
            )}

          </tbody>

        </table>
      </div>
    </div>
  )
}

export default FormData