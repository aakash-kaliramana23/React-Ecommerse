import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "./themeContext";
import "./Loader.css";


const ProductPage = () => {

  const { theme, toggleTheme } = useContext(ThemeContext);


  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const navigate = useNavigate();

  useEffect(() => {

    const storedProducts =
      JSON.parse(localStorage.getItem("productData")) || [];

    setProducts(storedProducts);
    setFilteredProducts(storedProducts);

  }, []);

  const handleFilter = (category) => {

    setSelectedCategory(category);

    if (category === "All") {
      setFilteredProducts(products);
    } else {

      const filtered = products.filter(
        (item) => item.category === category
      );

      setFilteredProducts(filtered);
    }
  };

  const categories = [
    "All",
    "Shirt",
    "Pants",
    "Shoes",
    "Accessories",
    "Jackets",
    "Hoodie",
    "T-Shirt",
    "SweatShirt",
    "Coats",
    "Jean",
  ];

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

  return (

<div className={`${theme === "dark" ? "min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black p-10" : "min-h-screen bg-purple-50 p-10"}`}>

<h1 className={`text-3xl font-bold text-center mb-10 ${
  theme === "dark" ? "text-purple-400" : "text-purple-700"
}`}>
        Our Products
      </h1>


      <div className="flex flex-wrap justify-center gap-3 mb-12">

        {categories.map((cat, index) => (

          <button
            key={index}
            onClick={() => handleFilter(cat)}
            className={`px-4 py-2 rounded-full border transition${selectedCategory === cat ? "bg-purple-600 text-white": theme === "dark"? "bg-gray-800 text-gray-200 border-gray-700" : "bg-white text-purple-600"}`}

          >
            {cat}
          </button>

        ))}

      </div>


      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-8">

        {filteredProducts.map((item) => (

          <div
            key={item.id}
            onClick={() => navigate(`/product/${item.id}`)}
className={`rounded-2xl shadow hover:shadow-xl transition cursor-pointer p-5
${theme === "dark"
  ? "bg-gray-800 text-gray-100 border border-gray-700"
  : "bg-white"}
`}
          >

            <img
              src={item.images?.[0]}
              alt={item.product}
              className="w-full h-60 object-cover rounded-xl"
            />

            <h2 className="font-semibold text-lg mt-4">
              {item.product}
            </h2>

            <p className={`${theme === "dark" ? "text-gray-300" : "text-gray-500"} text-sm mt-1`}
>
              {item.disc}
            </p>

            <p className="font-bold mt-3 text-purple-600">
              ₹{item.price}
            </p>

 <button
      onClick={() => addToCart(item)}
      className={`${theme === "dark" ? "bg-purple-600 hover:bg-purple-500 shadow-lg shadow-purple-900/30" : "bg-purple-600 text-white hover:bg-purple-700"} mt-4 w-full h-[40px] rounded-xl transition`}
    >
      Add To Cart
    </button>
          </div>

        ))}

      </div>

    </div>

  );
};

export default ProductPage;
