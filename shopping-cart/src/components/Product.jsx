import React, { useContext } from "react";
import { cartContext } from "./cartContext";

const Product = ({ product }) => {
  const { cart, setCart } = useContext(cartContext);
  const title =
    product.title.length > 30
      ? product.title.substring(0, 30) + "..."
      : product.title;

  const addCart = () => {
    setCart([...cart, product]);
  };

  const removeCart = () => {
    setCart(cart.filter((c) => c.id !== product.id));
  };

  const isInCart = cart.some((c) => c.id === product.id);

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col h-full">
      {/* Product Image */}
      <div className="bg-gray-50 p-3 sm:p-4 md:p-6 flex items-center justify-center h-40 sm:h-48 md:h-56 lg:h-64">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Product Details */}
      <div className="p-2.5 sm:p-3 md:p-4 flex flex-col flex-grow">
        <h3 className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold text-gray-800 mb-1.5 sm:mb-2 h-10 sm:h-12 md:h-14 line-clamp-2 overflow-hidden">
          {title}
        </h3>
        <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-500 mb-2 sm:mb-3 md:mb-4">
          ₹{product.price}
        </p>

        {/* Action Button */}
        <div className="mt-auto">
          {isInCart ? (
            <button
              className="w-full bg-red-500 hover:bg-red-600 text-white text-xs sm:text-sm md:text-base font-semibold py-2 sm:py-2.5 md:py-3 px-2 sm:px-3 md:px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-1 sm:space-x-2"
              onClick={removeCart}
            >
              <svg
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              <span className="hidden sm:inline">Remove</span>
              <span className="inline sm:hidden">Remove</span>
            </button>
          ) : (
            <button
              onClick={addCart}
              className="w-full bg-gray-800 hover:bg-gray-900 text-white text-xs sm:text-sm md:text-base font-semibold py-2 sm:py-2.5 md:py-3 px-2 sm:px-3 md:px-4 rounded-lg transition-colors duration-200"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Product;
