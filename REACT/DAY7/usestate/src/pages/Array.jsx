import { useState } from "react"


const Array = () => {

const  [ar,setAr] = useState (["Titan","Fastrack","Rolex","Smartwatch"])

const handleClick = (i)=>{

let copy = [...ar]

copy.push ( "Casio","Fossil")

  setAr(copy)
}


 const handleUpdate =(cid)=>{

   let copy = [...ar]

     copy [cid] = "Joker&witch"

       setAr(copy)
 }




 const handleDelete =(wid)=>{

   let copy = [...ar]

     const del = copy.filter((e,i)=>i!==wid)
     

       setAr(del)
 }



  return (
    <>
    
      <h1 className="flex justify-center items-center p-4 font-bold text-2xl">Collection of watches</h1>
   

      <div className="bg-purple-200 hover:bg-black min-h-creen flex gap-10 flex-row flex-wrap">
        {ar.map((e,i)=>(
            <div key={i}>
                <p className="bg-gray-100 flex justify-center shadow-xl gap-10 rounded-xl font-bold text-xl my-30 mx-10 p-10 hover:bg-gray-300">{e}</p>
                 
                 <div className= "flex gap-10 mx-10">

                   <button className="bg-orange-200 p-3 w-20 rounded-2xl font-bold hover:bg-red-300" onClick={handleClick}>Click To Add</button>

                   <button className="bg-orange-200 p-3 w-20 rounded-2xl font-bold hover:bg-red-300" onClick={()=>handleUpdate(i)}>Update</button>
                 
                  <button className="bg-orange-200 p-3 w-20 rounded-2xl font-bold hover:bg-red-300" onClick={()=>handleDelete(i)}>Delete</button>
                 </div>
            </div>
        ))}
            
            
      </div>
    

    </>
  )
}

export default Array













