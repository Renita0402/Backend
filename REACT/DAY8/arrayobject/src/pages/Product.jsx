import { useState } from "react";

;

const Product = () => {

const [items , setItems] = useState([
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mouse", price: 500 },
  { id: 3, name: "Keyboard", price: 1500 },
  { id: 4, name: "Monitor", price: 12000 },
  { id: 5, name: "Headphone", price: 2000 }
])


const [totalsum,setTotalsum]=useState(0);

const Addsal = ()=>{

  const copy =[...items]

  const totalsum = copy.reduce((acc,i)=>acc+i.price,0)

  setTotalsum(totalsum )
}

  return (
    <>
      
  <div className="bg-pink-200 h-100 flex  justify-center items-center">
 
{items.map((e,i)=>(

  <div key={(i)}>
 <div className="flex flex-col gap-5 p-7 w-40  border-1 border-black bg-white mx-4 rounded-2xl">
     <h1>{e.id}</h1>
    <p>{e.name}</p>
    <p>{e.price}</p>
 </div>

  </div>

))}

  <button className="bg-purple-300 p-5 flex rounded-2xl border-1 border-black"  onClick={Addsal}>Check This</button>
<h1>
  Total Amount:{totalsum}
</h1>

  </div>


    </>
  );
}

export default Product;
