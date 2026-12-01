import { useNavigate } from "react-router-dom"

const ProductList = () => {


    const move = useNavigate()

const items = [
    
    { productname:"Laptop",price:"50000"},
    { productname:"Bag",price:"900"},
    { productname:"Bottle",price:"200"},
    { productname:"Earing",price:"3000"},
    { productname:"Watch",price:"1100"},
    { productname:"shoe",price:"8000"},
    { productname:"Ring",price:"5000"},
    { productname:"Anklet",price:"7000"},

]


const handlebtn = (productid)=>{
    move(`/productlist/${productid}`)

}


  return (
    
    <>
   <div className="bg-gray-200 flex justify-center items-center flex-wrap p-18 gap-7 h-150">
      {items.map((e,i)=>(
        <div key={i} className="bg-white flex  flex-col rounded-4xl w-50 p-7 text-center">
            <h2>{e.productname}</h2>
            <p>{e.price}</p>
              <button onClick={()=>handlebtn(i)} className="bg-black my-3 text-center  rounded border-0 p-1 w-30 text-white">Buy Now</button>
        </div>
    ))}
    
   </div>
    </>
  )

}
export default ProductList
