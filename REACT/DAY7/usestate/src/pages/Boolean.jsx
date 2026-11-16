import { useState } from "react"


const Boolean = () => {

 const [isActive,setIsActive] = useState(false)

 const handleClick = ()=>{

  setIsActive(!isActive)

 }
  return (
  <>
   
      <div className="bg-gray-300 h-143 p-10 flex justify-center items-center">
        
       <div className="flex flex-col justify-center items-center p-2 gap-5 font-bold">
        {isActive? <p className="bg-green-400 flex items-center p-20 ">This is true</p> : <p className="bg-red-500 flex items-center p-20 ">This is false</p>}

        <button className="bg-black p-4 my-5 rounded w-35 font-bold text-white" onClick={handleClick}>{isActive?"ON":"OFF"}</button>
       
       
        

       </div>
    </div>
    </>
  )
}

export default Boolean






