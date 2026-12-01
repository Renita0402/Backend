import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Product = () => {

  const { cart, setCart } = useContext(CartContext);

  const product = [
    { id: 1, name:"Mobile", price: 15000 },
    { id: 2, name:"Laptop", price: 50000 },
    { id: 3, name:"Watch", price: 2000 },
    { id: 4, name:"Headphone", price: 1000 },
    { id: 5, name:"Keyboard", price: 1500 }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);

     alert("Product Added to Cart Successfully");
  };

  return (
    <div className="p-5 flex justify-center items-center">

      <h1 className="text-2xl font-bold mb-5">Products</h1>

      {product.map((i) => (
        <div key={i.id} className="border p-4 m-3">

          <h2>{i.name}</h2>
          <p>{i.price}</p>

          <button onClick={() => addToCart(i)}className="bg-purple-500 text-white p-2">Add to Cart</button>

        </div>
      ))}

    </div>
  );
};

export default Product;