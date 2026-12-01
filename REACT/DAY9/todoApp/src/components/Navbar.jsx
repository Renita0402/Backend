import { Link } from "react-router-dom";

const Navbar = () => {
    return (

<>
<div>
    <div className="bg-blue-400 flex justify-around text-xl items-center justify-between p-5 font-bold ">
     TODO APP
  
    
      <Link to="/todo">Todo</Link>
    </div>

  </div>
</>

    


  );
};

export default Navbar;