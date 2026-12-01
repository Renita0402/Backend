import { useNavigate , useParams} from "react-router-dom";

const Product = () => {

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



  const move = useNavigate()
  const back =()=>{
    move(-1)
  }

  const { productid } = useParams()


let productsinlge = items.find((e,i)=>i==productid)
console.log(productsinlge)
 
  // const back = ()=>{

  //   move(-1)

  // }

return (
   <>
   
<div className="bg-blue-950 h-142 flex justify-center items-center">

<div className="bg-gray-300 flex flex-col  items-center h-50 w-50  p-4 ">
   {productsinlge ? (
  <>
    <h2>{productsinlge.productname}</h2>
    <p>{productsinlge.price}</p>
  </>
) : (
  <p>Product Not Found</p>
)}
  <button onClick={back} className="bg-black  text-white  w-30 p-1 rounded-2xl ">Back</button>


   </div>

</div>
  
   </>
  )
}

export default Product