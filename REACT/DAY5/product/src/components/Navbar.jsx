import {Link} from "react-router-dom"

const Navbar = () => {
  return (
    <>
    

<div className="bg-black text-white gap-10 flex justify-between items-center p-5">
    <div>
        Logo
    </div>

    <div className=" flex gap-10"> 
      
<Link to = "/">Product</Link>
<Link to = "/productlist">ProductList</Link>
<Link to = "/hooks">Hooks</Link>


    </div>

</div>

    
    </>
  )
}

export default Navbar
