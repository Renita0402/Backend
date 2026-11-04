import Navbar from "./components/Navbar"
import Watch from "../pages/Watch"
import SmartWatch from "../pages/SmartWatch"
import Accessories from "../pages/Accessories"
import Sale from "../pages/Sale"
import Gifting from "../pages/Gifting"
import More from '../pages/More'


const App = () => {
  return (
   <>
   <Navbar/>
   <SmartWatch/>
   <Accessories/>
   <Sale/>
   <Gifting/>
   <More/>
   </>
  )
}

export default App