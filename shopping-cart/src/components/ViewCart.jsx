import React, { useContext, useEffect, useState } from "react";
import { cartContext } from "./cartContext";

const ViewCart = () => {
  const { cart, setCart } = useContext(cartContext);
  const [total, setTotal] = useState(0);

  //  Calculate total whenever cart changes
  useEffect(() => {
    setTotal(cart.reduce((acc, item) => acc + item.price, 0));
  }, [cart]);

  //  Remove item by ID
  const removeFromCart = (productId) => {
    setCart(cart.filter((c) => c.id !== productId));
  };

  //  Empty Cart View
  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <svg
          className="w-24 h-24 text-gray-300 mb-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Your Cart is Empty
        </h2>
        <p className="text-gray-600 text-base">
          Add some products to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-[2fr_1fr] gap-10">
        {/*  Cart Items */}
        <div className="space-y-5">
          {cart.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 flex items-center justify-between p-5"
            >
              {/* Product Image */}
              <div className="flex items-center space-x-4">
                <div className="w-24 h-24 bg-gray-50 rounded-xl flex items-center justify-center p-2">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Product Details */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
                    {product.title.length > 40
                      ? product.title.substring(0, 40) + "..."
                      : product.title}
                  </h3>
                  <p className="text-gray-500 mt-1 text-sm">
                    {product.category || "Product"}
                  </p>
                  <p className="text-xl font-bold text-gray-800 mt-2">
                    ₹{product.price.toFixed(2)}
                  </p>
                </div>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => removeFromCart(product.id)}
                className="text-red-500 hover:text-red-600 bg-red-50 hover:bg-red-100 p-2 rounded-full transition"
                title="Remove from cart"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm p-6 h-fit sticky top-24">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Order Summary
          </h2>

          <div className="space-y-4 text-gray-700">
            <div className="flex justify-between">
              <span>Items</span>
              <span className="font-medium">{cart.length}</span>
            </div>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium">₹{total.toFixed(2)}</span>
            </div>

            <div className="border-t border-gray-200 pt-4">
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span className="text-yellow-500">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full bg-gray-800 hover:bg-gray-900 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition duration-200 mt-4">
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewCart;
