import Product from "./components/Product"
import Studentlist from "./components/Studentlist"
import Studentprofile from "./components/Studentprofile"

const App = () => {
  return (
    <>
      <div>
        <Studentlist/>
        <Studentprofile />
        <Product/>
      </div>
    </>
  )
}

export default App
