import {Link} from "react-router-dom"


const Navbar = () => {
  return (
    <>
    <div className=" bg-gradient-to-br from-black via-purple-950 to-violet-950  border-b-2 border-white p-5 text-white  text-xl font-bold flex justify-between">
          <div>
        Logo
      </div>

    <div className="  flex gap-10"> 
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/service">Service</Link>
        <Link to="/hooks">Hooks</Link>

        
    </div>

    </div>
    </>
  )
}

export default Navbar
