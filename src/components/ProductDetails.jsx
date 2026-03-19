import React, { useContext, useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ThemeContext } from "./themeContext";

const ProductDetail = () => {

  const { theme, toggleTheme } = useContext(ThemeContext);

  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [similarProducts, setSimilarProducts] = useState([]);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {

    const storedProducts =
      JSON.parse(localStorage.getItem("productData")) || [];

    const foundProduct = storedProducts.find(
      (item) => item.id?.toString() === id
      
    );

    setProduct(foundProduct || null);

    if (foundProduct) {

      const filtered = storedProducts.filter(
        (item) =>
          item.category === foundProduct.category &&
          item.id !== foundProduct.id
      );

      setSimilarProducts(filtered);
      console.log(filtered);
    }

  }, [id]);

  if (!product) {
    return (
      <div className={`${theme === "dark" ? "bg-gray-900 text-white" : "bg-[#f8f7ff]"} min-h-screen flex items-center justify-center text-xl`}>
        Product not found
      </div>
    );
  }

  const images = product.images || [];
  const features = product.features || [];

  const handleAddToCart = () => {

    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find((item) => item.id === product.id);

    if (existing) {
      existing.quantity = (existing.quantity || 1) + 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

  };

  return (

    <div className={`${theme === "dark" ? "bg-gray-900 text-white" : "bg-[#f8f7ff]"} min-h-screen p-10`}>

      <div className={`${theme === "dark" ? "bg-gray-800 text-white" : "bg-white"} max-w-5xl mx-auto p-10 rounded-3xl shadow flex gap-10`}>

        <div className="w-1/2">

          <img
            src={images[activeImage]}
            className="w-full h-96 object-cover rounded-2xl"
          />

          <div className="flex gap-3 mt-4">

            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                onClick={() => setActiveImage(index)}
                className="w-20 h-20 object-cover rounded cursor-pointer border"
              />
            ))}

          </div>

        </div>

        <div className="w-1/2">

          <h1 className="text-3xl font-bold mb-4">
            {product.product}
          </h1>

          <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-600"} mb-4`}>
            {product.disc}
          </p>

          <p className="text-2xl font-semibold mb-6">
            ₹{product.price}
          </p>

          <ul className="mb-6 space-y-2">

            {features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}

          </ul>

          <button
            onClick={handleAddToCart}
            className={`${theme === "dark" ? "bg-purple-600 text-white" : "bg-purple-600 text-white"} px-6 py-3 rounded-xl`}
          >
            Add To Cart
          </button>

        </div>

      </div>

      <div className="max-w-5xl mx-auto mt-16">

        <h2 className={`${theme === "dark" ? "text-purple-400" : "text-purple-700"} text-2xl font-bold mb-6`}>
          Similar Products
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {similarProducts.map((item) => (

            <div
              key={item.id}
              onClick={() => navigate(`/product/${item.id}`)}
              className={`${theme === "dark" ? "bg-gray-800 text-white" : "bg-white"} p-6 rounded-2xl shadow hover:shadow-lg cursor-pointer`}
            >

              <img
                src={item.images?.[0]}
                className="w-full h-56 object-cover rounded-xl"
              />

              <h3 className="font-semibold text-lg mt-4">
                {item.product}
              </h3>

              <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-500"} text-sm`}>
                {item.disc}
              </p>

              <p className="font-bold mt-2">
                ₹{item.price}
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>

  );
};

export default ProductDetail;
