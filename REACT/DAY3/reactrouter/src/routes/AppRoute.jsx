import {Routes, Route} from "react-router-dom"
import HomePage from "../pages/HomePage"
import OurStory from "../pages/OurStory"
import OurProducts from "../pages/OurProducts"
import StoreLocator from "../pages/StoreLocator"  
import ContactUs from "../pages/ContactUs"  
import NutritionalInfo from "../pages/NutritionalInfo" 
import OrderOnline from "../pages/OrderOnline"

const AppRoute = () => {
  return (
    
      <Routes>

    <Route path="/" element={<HomePage />} />
    <Route path="/OurStory" element={<OurStory />} />
    <Route path="/OurProducts" element={<OurProducts />} />
    <Route path="/StoreLocator" element={<StoreLocator />} />
    <Route path="/ContactUs" element={<ContactUs />} />
    <Route path="/NutritionalInfo" element={<NutritionalInfo />} />
    <Route path="/OrderOnline" element={<OrderOnline />} />

    </Routes>

  
  )
}

export default AppRoute
