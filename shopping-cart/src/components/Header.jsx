import React from "react";
import { Link } from "react-router-dom";

const Header = ({ cart }) => {
  return (
    <nav className="bg-gray-800 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-3 sm:px-4 md:px-6 max-w-7xl">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <div className="logo text-white text-lg sm:text-xl md:text-2xl font-bold flex items-center">
            <svg
              className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 mr-1.5 sm:mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            <span className="hidden xs:inline sm:inline">Product Cart</span>
            <span className="inline xs:hidden sm:hidden">Cart</span>
          </div>

          {/* Navigation */}
          <ul className="flex space-x-3 sm:space-x-4 md:space-x-6">
            <li>
              <Link
                to="/"
                className="text-white hover:text-gray-300 font-medium transition-colors duration-200 flex items-center space-x-1"
              >
                <svg
                  className="w-5 h-5 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
                <span className="hidden sm:inline text-sm md:text-base">Home</span>
              </Link>
            </li>
            <li>
              <Link
                to="/Cart"
                className="text-white hover:text-gray-300 font-medium transition-colors duration-200 flex items-center space-x-1 sm:space-x-2"
              >
                <div className="relative">
                  <svg
                    className="w-5 h-5 sm:w-5 sm:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                  {cart.length > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-4 h-4 sm:w-5 sm:h-5 flex items-center justify-center">
                      {cart.length}
                    </span>
                  )}
                </div>
                <span className="hidden sm:inline text-sm md:text-base">Cart</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;