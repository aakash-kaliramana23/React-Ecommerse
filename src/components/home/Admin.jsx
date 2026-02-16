import React, { useState, useEffect } from "react";

const Admin = () => {
  const [showForm, setShowForm] = useState(false);

  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem("products");
    return savedProducts ? JSON.parse(savedProducts) : [
      {
        id: 1,
        name: "Hakked Jacket",
        price: 100,
        image: "https://via.placeholder.com/150",
        description: "Winter Jacket",
      },
    ];
  });

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
  });

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleChange = (e) => {
    setNewProduct({
      ...newProduct,
      [e.target.name]: e.target.value,
    });
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) {
      alert("Please fill required fields");
      return;
    }

    const productToAdd = {
      id: Date.now(),
      ...newProduct,
    };

    setProducts([...products, productToAdd]);

    setNewProduct({
      name: "",
      price: "",
      image: "",
      description: "",
    });

    setShowForm(false);
  };

  const handleDelete = (id) => {
    const updatedProducts = products.filter((item) => item.id !== id);
    setProducts(updatedProducts);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Manage Products</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          + Add Product
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-xl shadow-lg mb-8">
          <h2 className="text-xl font-bold mb-4">Add Product</h2>

          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={newProduct.name}
            onChange={handleChange}
            className="w-full border p-2 mb-3 rounded"
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={newProduct.image}
            onChange={handleChange}
            className="w-full border p-2 mb-3 rounded"
          />

          <textarea
            name="description"
            placeholder="Description"
            value={newProduct.description}
            onChange={handleChange}
            className="w-full border p-2 mb-3 rounded"
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={newProduct.price}
            onChange={handleChange}
            className="w-full border p-2 mb-3 rounded"
          />

          <button onClick={handleAddProduct} className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700">
            Add
          </button>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="grid grid-cols-3 bg-gray-200 p-4 font-semibold">
          <p>Product</p>
          <p>Price</p>
          <p className="text-center">Actions</p>
        </div>

        {products.map((item) => (
          <div key={item.id} className="grid grid-cols-3 items-center p-4 border-b">
            <div className="flex items-center gap-4">
              <img src={item.image || "https://via.placeholder.com/150"} alt="" className="w-16 h-16 rounded-lg object-cover" />
              <div>
                <p className="font-medium">{item.name}</p>
                <p className="text-sm text-gray-500">{item.description}</p>
              </div>
            </div>

            <p className="font-semibold">${item.price}</p>

            <div className="flex justify-center gap-3">
              <button className="bg-gray-300 px-4 py-2 rounded-lg">
                Edit
              </button>

              <button onClick={() => handleDelete(item.id)} className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600" >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
