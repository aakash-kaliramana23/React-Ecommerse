import React from "react"

const User = () => {
  return (
  <div className="bg-gray-100 min-h-screen p-10">

   

    <div className="grid grid-cols-4 gap-8 mt-10">

      <div className="bg-white w-64 rounded-xl shadow-lg">
        <img src="https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRdepTuVQrDQsAupKao3TRQzMhX_2Z7ceKHbYxg3qkjL6Kg6dRNxu5w44xrHiDDCUm3JyqHU0XHWLu_DwGuyo_9n54h501kWMqzFLusRtQrBadgAiRBOtlmsw"alt="Jacket" className="h-48 w-full object-cover rounded-t-xl"/>
        <div className="p-4">
          <h2 className="font-semibold">Jacket</h2>
          <p className="text-blue-600 font-bold">$100</p>
          <button className="mt-2 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
            Add to Cart
          </button>
        </div>
      </div>
           <div className="bg-white w-64 rounded-xl shadow-lg">
        <img src="https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTZd7MjfZRIgXeF-e5zoCG01AUH8blTDRPbQX0fqKwks_qyA-nr0VlCqivcaBIKDic5XLbnmmA_Nh9NNGoXIh2KtyJiHj4IjfaUzJWcldb6fGt1nPJ4CQbzXe0"alt="Jacket" className="h-48 w-full object-cover rounded-t-xl"/>
        <div className="p-4">
          <h2 className="font-semibold">Shoe</h2>
          <p className="text-blue-600 font-bold">$100</p>
          <button className="mt-2 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
            Add to Cart
          </button>
        </div>
      </div>
           <div className="bg-white w-64 rounded-xl shadow-lg">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSFzRbrk24zxR01e4ds8-gljAEGcCS5gbZdeg&s"alt="Jacket" className="h-48 w-full object-cover rounded-t-xl"/>
        <div className="p-4">
          <h2 className="font-semibold">Pants</h2>
          <p className="text-blue-600 font-bold">$100</p>
          <button className="mt-2 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
            Add to Cart
          </button>
        </div>
      </div>
           <div className="bg-white w-64 rounded-xl shadow-lg">
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRH4c0HskZ7qRVyhop7-IRmQZ6xMQYHmMWd-g&s"alt="Jacket" className="h-48 w-full object-cover rounded-t-xl"/>
        <div className="p-4">
          <h2 className="font-semibold">Aston Martin F1 Spec Watch</h2>
          <p className="text-blue-600 font-bold">$100</p>
          <button className="mt-2 w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
            Add to Cart
          </button>
        </div>
      </div>



    </div>
  </div>
  )
}

export default User
