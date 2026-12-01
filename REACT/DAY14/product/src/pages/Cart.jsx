import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {

  const { cart, setCart } = useContext(CartContext);

  const removeCart = (id) => {
    const filterData = cart.filter((item) => item.id !== id);
    setCart(filterData);
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <div className="p-5">
       <h1 className="text-2xl font-bold mb-5">My Cart</h1>

      {cart.length === 0 ? (<p>Cart is Empty</p>) : (<>
          {cart.map((i) => (

            <div key={i.id} className="border p-4 m-3 rounded">

              <h2 className="font-bold">{i.name}</h2>

              <p>Price: {i.price}</p>

              <button onClick={() => removeCart(i.id)}className="bg-red-500 text-white px-3 py-2 mt-2 rounded">Remove </button>

            </div>
          ))}

          <button onClick={clearCart}className="bg-black text-white px-4 py-2 rounded">Clear Cart</button>
        </>
      )}

    </div>
  );
};

export default Cart;
