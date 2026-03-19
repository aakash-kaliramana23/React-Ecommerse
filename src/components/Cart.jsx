import React, { useContext, useEffect, useState } from "react";
import { Trash, Plus, Minus } from "lucide-react";
import { ThemeContext } from "./themeContext";

const Cart = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);


    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        try {
            const data = localStorage.getItem("cart");
            if (data) {
                setCartItems(JSON.parse(data));
            }
        } catch (error) {
            console.log("Error reading cart:", error);
            setCartItems([]);
        }
    }, []);

    const updateCart = (update) => {
        setCartItems(update);
        localStorage.setItem("cart", JSON.stringify(update));
    };

    const removeItem = (index) => {
        const updatedCart = cartItems.filter((el, i) => i !== index);
        updateCart(updatedCart);
    };

const increaseQty = (index) => {
    updateCart(
        cartItems.map((item, i) =>
            i === index ? { ...item, qty: item.qty + 1 } : item
        )
    );
};

const decreaseQty = (index) => {
    updateCart(
        cartItems.map((item, i) =>
            i === index
                ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 }
                : item
        )
    );
};


    const totalPrice = cartItems.reduce(
        (total, item) => total + Number(item.price) * Number(item.qty),
        0
    );

    const handleBuyButton = () => {
        alert("Thank you for your purchase!");
        updateCart([]);
    };

    return (
        <div className={`${theme === "dark" ? "flex min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-gray-300" : "flex min-h-screen bg-gradient-to-br from-[#f3e8ff] via-[#ede9fe] to-[#e0e7ff] text-[#3b2f5c]"}`}>

            <div className="w-1/2 p-10 overflow-y-auto">

                {cartItems.length === 0 && (
                    <h2 className={`${theme === "dark" ? "text-gray-300" : "text-[#7c3aed]"} text-2xl font-bold`}>
                        Cart is Empty
                    </h2>
                )}

                {cartItems.map((item, index) => (
                    <div 
                        key={index} 
                        className={`${theme === "dark" ? "flex justify-between items-center bg-gray-800 backdrop-blur-lg p-6 mb-6 rounded-2xl shadow-md border border-purple-200 hover:-translate-y-1 hover:shadow-xl transition duration-300" : "flex justify-between items-center bg-white/60 backdrop-blur-lg p-6 mb-6 rounded-2xl shadow-md border border-purple-200 hover:-translate-y-1 hover:shadow-xl transition duration-300"}`}
                    >
                        
                        <div className="flex gap-6 items-center">
                            <img 
                                src={item.image} 
                                alt="" 
                                className={`${theme === "dark" ? "w-[100px] h-[100px] object-cover rounded-xl border border-purple-200" : "w-[100px] h-[100px] object-cover rounded-xl border border-purple-200"}`} 
                            />
                            <div>
                                <h2 className={`${theme === "dark" ? "text-xl font-bold text-[#4c1d95]" : "text-xl font-bold text-[#4c1d95]"}`}>
                                    {item.product}
                                </h2>
                                <p className={`${theme === "dark" ? "text-lg font-semibold text-[#7c3aed]" : "text-lg font-semibold text-[#7c3aed]"}`}>
                                    ₹{item.price}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">

                            <div className={`${theme === "dark" ? "flex gap-4 bg-gray-700 h-[40px] w-[120px] rounded-xl justify-center items-center" : "flex gap-4 bg-purple-100 h-[40px] w-[120px] rounded-xl justify-center items-center"}`}>
                                <Plus 
                                    onClick={() => increaseQty(index)} 
                                    size={18}
                                    className="cursor-pointer hover:text-[#7c3aed]"
                                />
                                <p className="font-semibold">{item.qty}</p>
                                <Minus 
                                    onClick={() => decreaseQty(index    )}  
                                    size={18}
                                    className="cursor-pointer hover:text-[#7c3aed]"
                                />
                            </div>

                            <div 
                                onClick={() => removeItem(index)} 
                                className="cursor-pointer text-red-400 hover:text-red-600 transition"
                            >
                                <Trash />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="w-1/2 flex justify-center items-center">
                <div className={`${theme === "dark" ? "bg-gray-800 backdrop-blur-lg p-10 rounded-3xl shadow-xl w-[70%] border border-purple-200" : "bg-white/70 backdrop-blur-lg p-10 rounded-3xl shadow-xl w-[70%] border border-purple-200"}`}>
                    
                    <h1 className={`${theme === "dark" ? "text-gray-300" : "text-[#4c1d95]"} text-3xl font-bold mb-8`}>
                        Cart Totals
                    </h1>

                    <div className="flex justify-between text-lg font-semibold mb-4">
                        <span>Total Products:</span>
                        <span>{cartItems.length}</span>
                    </div>

                    <div className={`${theme === "dark" ? "flex justify-between text-lg font-semibold mb-8 text-gray-300" : "flex justify-between text-lg font-semibold mb-8 text-[#7c3aed]"}}`}>
                        <span>Total Price:</span>
                        <span>₹{totalPrice}</span>
                    </div>

                    <button className="w-full h-[50px] bg-gradient-to-r from-[#c084fc] to-[#a78bfa] text-white rounded-xl hover:scale-105 transition duration-300 shadow-md" onClick={handleBuyButton}>
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Cart;
