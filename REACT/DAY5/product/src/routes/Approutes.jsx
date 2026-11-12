import { Routes,Route} from "react-router-dom"

import Product from "../pages/Product"
import ProductList from "../pages/ProductList"
import Hooks from "../pages/Hooks"

const Approutes = () => {
  return (
    <>
      <Routes>

     
       <Route path="/ProductList" element = {<ProductList/>} />
       <Route path="/Hooks" element = {<Hooks/>} />
       <Route path="/ProductList/:Productid"element={<Product/>}/>


      </Routes>
    </>
  )
}

export default Approutes
