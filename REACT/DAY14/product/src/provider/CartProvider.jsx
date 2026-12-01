import { useState } from "react";
import { CartContext } from "../context/CartContext";

const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  return (
    <CartContext.Provider value={{ cart, setCart }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;