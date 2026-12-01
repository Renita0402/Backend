
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-lg">

        <div className="text-2xl font-bold text-blue-400">
          Logo
        </div>

        <div className="flex gap-8 font-medium">

          <Link to="/product" >Product</Link>

          <Link to="/cart">Cart</Link>
        </div>
      </div>
    </>
  );
};

export default Navbar;
