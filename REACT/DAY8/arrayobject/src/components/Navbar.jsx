import {Link} from "react-router-dom"

const Navbar = () => {
  return (
    <>
      <div className="bg-blue-400 flex justify-around text-xl items-center gap-8 p-5 font-bold ">
    <Link to = "/">Employee</Link>
    <Link to = "/product">Product</Link>
   <Link to ="/student">Student</Link>
    <Link to ="/list">List</Link>

      </div>
    </>
  );
}

export default Navbar;
