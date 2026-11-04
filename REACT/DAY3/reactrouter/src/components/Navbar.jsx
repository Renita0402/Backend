import {Link} from "react-router-dom"
import logo  from '../assets/Logo/ibaco-logo-new.png'

const Navbar = () => {
  return (
    
    <div className="flex justify-between shadow-md items-center bg-white p-5 fixed top-0 w-screen">

    <div className="mx-15">

    </div>

    <div className="mx-10 flex gap-10 p-2 font-bold">   
      
    <Link to ="./OurStory">Our Story</Link>
    <Link to ="./OurProducts">Our Products</Link>
    <Link to ="./StoreLocator">Store Locator</Link>
          <img src={logo}  className="w-30"alt="" />
    <Link to ="./ContactUs">Contact Us</Link>
    <Link to ="./NutritionalInfo">Nutritional Info</Link>
    <Link to ="./OrderOnline">Order Online</Link>
     
    </div>
  
  <div>
    <button className="bg-black text-white px-5 py-2 rounded-full hover:bg-gray-800 transition">
  What's New
</button>
  </div>

    </div>
    
  )
}

export default Navbar