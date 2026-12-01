import { Routes,Route } from "react-router-dom"
import Employee from "../pages/Employee"
import Product from "../pages/Product"
import Student from "../pages/Student"
import Navbar from "../components/Navbar"
import List from "../pages/List"

const Approute = () => {
  return (
    <>
    <Navbar/>
    <div>
      
        <Routes>
            <Route path="/" element={<Employee/>}/>
           <Route path="/product" element={<Product/>}/>
           <Route path="/student" element={<Student/>}/>
            <Route path="/list" element={<List/>}/>
           
        </Routes>
    </div>
    </>
  );
}

export default Approute;
