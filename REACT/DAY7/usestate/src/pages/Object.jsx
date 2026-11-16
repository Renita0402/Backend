
import { useState } from "react"

const Object = () => {

  const [mobile, setMobile] = useState({brand: "Samsung", model: "S24", price: 50000,color:"Black"})

  const updatePrice = () => {
    setMobile({
      ...mobile,
      price: 60000
    })
  }

  const deleteColor = () => {
    const { color, ...rest } = mobile
    setMobile(rest)
  }

  return (
    <div className="bg-gray-200 min-h-screen flex flex-col p-10">

      <h1>Mobile Details</h1>

      <h2>Brand: {mobile.brand}</h2>
      <h2>Model: {mobile.model}</h2>
      <h2>Price: ₹{mobile.price}</h2>
      <h2>Color: {mobile.color ?? "Not Available"}</h2>

     <div>
         <button onClick={updatePrice}> Update Price</button>

         <button onClick={deleteColor}> Delete Color </button>
     </div>

    </div>
  )
}

export default Object
