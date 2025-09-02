import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useAppDispatch } from "./hooks";
import Navbar from "./components/Navbar";
import CategoriesPage from "./pages/CategoriesPage";
import ProductListPage from "./pages/ProductListPage";
import CartPage from "./pages/CartPage";
import HomePage from "./pages/HomePage";


function App() {

  return (
      <div style={{padding:0,margin:0}}>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/category" element={<CategoriesPage />} />
          <Route path="/category/:category" element={<ProductListPage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
    </div>
  );
}

export default App;
