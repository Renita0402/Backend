import { Routes , Route } from "react-router-dom"
import Boolean from "../pages/Boolean"
import Nullish from "../pages/Nullish"
import Array from "../pages/Array"
import Object from "../pages/Object"




const AppRoute = () => {
  return (
  <>
    <div>
      <Routes>

  <Route path="/" element={<Boolean/>}  />
  <Route path="/nullish" element={<Nullish/>} />
  <Route path="/array" element={<Array/>} />
  <Route path="/object" element={<Object/>} />
 




      </Routes>
    </div>
  </>
  )
}

export default AppRoute
