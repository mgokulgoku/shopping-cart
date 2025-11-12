import React, { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import ViewCart from "./components/ViewCart";
import { cartContext } from "./components/cartContext";

const App = () => {
  const [cart, setCart] = useState([]);

  return (
    <cartContext.Provider value={{ cart, setCart }}>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-50 flex flex-col">
          <Header cart={cart} />
          <div className="flex-grow container mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6 md:py-8 max-w-7xl">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/Cart" element={<ViewCart />} />
            </Routes>
          </div>
          <Footer/>
        </div>
      </BrowserRouter>
    </cartContext.Provider>
  );
};

export default App;