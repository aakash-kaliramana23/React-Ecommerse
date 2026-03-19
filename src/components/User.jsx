import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "./themeContext";
import "./Loader.css";


const User = () => {

  const { theme, toggleTheme } = useContext(ThemeContext);
  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("productData")) || [];
    setProducts(stored);
  }, []);
  useEffect(() => {
  setTimeout(() => {
    const stored = JSON.parse(localStorage.getItem("productData")) || [];
    setProducts(stored);
    setLoading(false);
  }, 4000); 
}, []);

  
 
  const featured = products.filter((p) => Number(p.type) === 1);
  const trending = products.filter((p) => Number(p.type) === 2);
  const recommended = products.filter((p) => Number(p.type) === 3);

  const addToCart = (item) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find((p) => p.id === item.id);

  if (existingItem) {
    cart = cart.map((p) =>
      p.id === item.id ? { ...p, qty: p.qty + 1 } : p
    );
  } else {
    cart.push({
      id: item.id,
      product: item.product,
      price: item.price,
      image: item.images?.[0],
      qty: 1,
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
};


const ProductCard = ({ item }) => (
  <div className={`${theme === "dark" ? "bg-gray-800/80 backdrop-blur-md text-gray-100 border border-gray-700" : "bg-white"} p-6 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300 `}>

    <img
      src={item.images?.[0]}
      alt={item.product}
      className="w-full h-60 object-cover rounded-xl cursor-pointer"
      onClick={() => navigate(`/product/${item.id}`)}
    />

    <h2 className={`${theme === "dark" ? "text-purple-400" : "text-purple-700"} font-semibold text-lg mt-4 cursor-pointer hover:text-purple-600 transition`}>
      {item.product}
    </h2>

    <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-600"} text-sm mt-1`}>
      {item.disc}
    </p>

    <p className="font-semibold mt-3 text-purple-600">
      ₹{item.price}
    </p>

    <button
      onClick={() => addToCart(item)}
      className={`${theme === "dark" ? "bg-purple-600 hover:bg-purple-500 shadow-lg shadow-purple-900/30" : "bg-purple-600 text-white hover:bg-purple-700"} mt-4 w-full h-[40px] rounded-xl transition`}
    >
      Add To Cart
    </button>

  </div>
);

if (loading) {
  return (
       <div className="fixed inset-0 flex items-center justify-center bg-white/30 backdrop-blur-xl z-50">
      
        <div className="loader"></div>

     </div>
  );
}

  return (
    <div className={`${theme === "dark" ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-100" : "bg-gradient-to-br from-purple-100 to-pink-100"} min-h-screen p-10`}>


      {featured.length > 0 && (
        <>
          <h1 className="text-3xl font-bold mb-8 text-purple-700">
             Featured
          </h1>
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {featured.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}

      {trending.length > 0 && (
        <>
          <h1 className="text-3xl font-bold mb-8 text-purple-700">
             Trending
          </h1>
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {trending.map((item) => (
              <ProductCard key={item.id} item={item} />

            ))}
           
          </div>
        </>
      )}
          
      {recommended.length > 0 && (
        <>
          <h1 className="text-3xl font-bold mb-8 text-purple-700">
             Recommended
          </h1>
          <div className="grid md:grid-cols-3 gap-8">
            {recommended.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        </>
      )}

      {products.length === 0 && (
        <div className={`${theme === "dark" ? "text-gray-400" : "text-gray-600"} text-center text-xl mt-20`}>
          No products available 
        </div>
      )}
    </div>
  );
};

export default User;