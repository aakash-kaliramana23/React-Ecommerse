import React, { useContext, useEffect, useState } from "react";
import { Pen, Trash } from "lucide-react";
import { ThemeContext } from "./themeContext";
import { toast, ToastContainer } from "react-toastify";


const Admin = ({ profiles, setProfiles }) => {
  
  const { theme, toggleTheme } = useContext(ThemeContext);

const [isOpen, setIsOpen] = useState(false);

  const [images, setImages] = useState([]);
  const [imageInput, setImageInput] = useState("");

  const [price, setPrice] = useState("");
  const [product, setProduct] = useState("");
  const [disc, setDisc] = useState("");
  const [type, setType] = useState("");

  const [features, setFeatures] = useState([]);
  const [featureInput, setFeatureInput] = useState("");

  const [editId, setEditId] = useState(null);
  const [category, setCategory] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("productData")) || [];
    setProfiles(stored);
  }, [setProfiles]);

  const addImage = () => {
    if (!imageInput) return;
    setImages([...images, imageInput]);
    setImageInput("");
  };

  const addFeature = () => {
    if (!featureInput) return;
    setFeatures([...features, featureInput]);
    setFeatureInput("");
  };

  const handleSubmit = () => {

   if (!images.length || !price || !product || !disc || !type || !category) {
 toast.error("Please fill all fields");
  return;
}


    const productData = {
      id: editId || Date.now(),
      images,
      product,
      disc,
      price: Number(price),
      type: Number(type),
      category,
      features,
    };

    let updatedProducts;

    if (editId !== null) {
      updatedProducts = profiles.map((item) =>
        item.id === editId ? productData : item
      );
    } else {
      updatedProducts = [...profiles, productData];
    }
    if (editId !== null) {
  toast.success("Product updated successfully");
} else {
  toast.success("Product added successfully");
}


    setProfiles(updatedProducts);
    localStorage.setItem("productData", JSON.stringify(updatedProducts));

    setImages([]);
    setFeatures([]);
    setProduct("");
    setDisc("");
    setPrice("");
    setType("");
    setCategory("");
    setEditId(null);
  };

  const handleDelete = (id) => {
    const filtered = profiles.filter((item) => item.id !== id);
    setProfiles(filtered);
    localStorage.setItem("productData", JSON.stringify(filtered));
    toast.success("Product deleted successfully");
  };

const handleEdit = (id) => {
  const selected = profiles.find((item) => item.id === id);
  if (!selected) return;

  setEditId(selected.id);
  setImages(selected.images || []);
  setProduct(selected.product);
  setDisc(selected.disc);
  setPrice(selected.price);
  setType(selected.type);
  setFeatures(selected.features || []);
  setCategory(selected.category || "");

  setIsOpen(true); // 🔥 open modal
};


return (
  <div className={`${theme === "dark" ? "bg-gray-900 text-white" : "bg-[#f8f7ff]"} min-h-screen p-10`}>
    <ToastContainer />

    <button
      onClick={() => setIsOpen(true)}
      className="mb-10 bg-purple-600 text-white px-6 py-2 rounded-lg"
    >
      Add Product
    </button>

    {/* PRODUCT LIST */}
    <div className="grid md:grid-cols-3 gap-8 mb-20">
      {profiles.map((item) => (
        <div key={item.id} className={`${theme === "dark" ? "bg-gray-800 text-white" : "bg-white"} p-6 rounded-2xl shadow`}>
          <img
            src={item.images?.[0]}
            alt={item.product}
            className="w-full h-60 object-cover rounded-xl"
          />

          <h2 className="font-semibold text-xl mt-4">{item.product}</h2>

          <p className={`${theme === "dark" ? "text-gray-400" : "text-gray-500"} text-sm`}>
            {item.disc}
          </p>

          <p className="font-bold mt-3">₹{item.price}</p>

          <p className="text-xs text-purple-600 mt-1">{item.category}</p>

          <div className="flex justify-between mt-5">
            <Pen
              onClick={() => handleEdit(item.id)}
              className="cursor-pointer text-purple-500"
            />
            <Trash
              onClick={() => handleDelete(item.id)}
              className="cursor-pointer text-pink-500"
            />
          </div>
        </div>
      ))}
    </div>

    {/* 🔥 MODAL */}
    {isOpen && (
      <div
        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
        onClick={() => setIsOpen(false)} // close on outside click
      >
        <div
          className={`${theme === "dark" ? "bg-gray-800 text-white" : "bg-white"} w-full max-w-md p-8 rounded-2xl shadow-lg space-y-4 relative`}
          onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
        >
          {/* CLOSE BUTTON */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-3 right-3 text-xl font-bold"
          >
            ✖
          </button>

          <h1 className="text-2xl font-bold text-center">
            {editId ? "Update Product" : "Add Product"}
          </h1>

          {/* IMAGE INPUT */}
          <div className="flex gap-2">
            <input
              value={imageInput}
              onChange={(e) => setImageInput(e.target.value)}
              placeholder="Image URL"
              className="flex-1 border p-2 rounded"
            />
            <button
              onClick={addImage}
              className="bg-purple-500 text-white px-3 rounded"
            >
              Add
            </button>
          </div>

          <div className="flex gap-2 flex-wrap">
            {images.map((img, index) => (
              <img key={index} src={img} className="w-16 h-16 rounded object-cover" />
            ))}
          </div>

          {/* FEATURES */}
          <div className="flex gap-2">
            <input
              value={featureInput}
              onChange={(e) => setFeatureInput(e.target.value)}
              placeholder="Feature"
              className="flex-1 border p-2 rounded"
            />
            <button
              onClick={addFeature}
              className="bg-purple-500 text-white px-3 rounded"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {features.map((f, i) => (
              <span key={i} className="bg-purple-100 px-2 py-1 rounded text-sm">
                {f}
              </span>
            ))}
          </div>

          {/* INPUTS */}
          <input
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="Product Name"
            className="w-full border p-2 rounded"
          />

          <input
            value={disc}
            onChange={(e) => setDisc(e.target.value)}
            placeholder="Description"
            className="w-full border p-2 rounded"
          />

          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price"
            className="w-full border p-2 rounded"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border p-2 rounded"
          >
            <option value="">Select Section</option>
            <option value="1">Featured</option>
            <option value="2">Trending</option>
            <option value="3">Recommended</option>
          </select>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border p-2 rounded"
          >
            <option value="">Select Category</option>
            <option value="Shirt">Shirt</option>
            <option value="Pants">Pants</option>
            <option value="Shoes">Shoes</option>
            <option value="Accessories">Accessories</option>
            <option value="Jackets">Jackets</option>
            <option value="Hoodie">Hoodie</option>
            <option value="T-Shirt">T-Shirt</option>
            <option value="SweatShirt">SweatShirt</option>
            <option value="Coats">Coats</option>
            <option value="Jean">Jean</option>
          </select>

          <button
            onClick={() => {
              handleSubmit();
              setIsOpen(false); 
            }}
            className="w-full bg-purple-500 text-white py-2 rounded"
          >
            {editId ? "Update" : "Add"}
          </button>
        </div>
      </div>
    )}
  </div>
);
};

export default Admin;