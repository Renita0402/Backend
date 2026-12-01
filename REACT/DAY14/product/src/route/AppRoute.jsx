import { Routes, Route } from "react-router-dom";

import Navbar from "../components/Navbar";
import Product from "../pages/Product";
import Cart from "../pages/Cart";

const AppRoute = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/product" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </>
  );
};

export default AppRoute;