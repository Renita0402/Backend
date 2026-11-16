import { Link } from "react-router-dom"

const Navbar = () => {
  return (
   <>
    <div className="bg-black p-5 flex justify-between text-white font-bold shadow items-center">
      <div>
        logo
      </div>

      <div className="flex gap-15">
    <Link to = "/">Boolean</Link>
    <Link to = "/nullish">Nullish</Link>
    <Link to = "/array">Array</Link>
    <Link to = "/object">Object</Link>
     

      </div>

    </div>
   </>
  )
}

export default Navbar
