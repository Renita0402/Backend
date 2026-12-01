import { useState } from "react";

const Student = () => {

const[mark,setMark]=useState([
  { id: 1, name: "Arun", marks: 75 },
  { id: 2, name: "Bala", marks: 85 },
  { id: 3, name: "Kumar", marks: 65 }
])

const handleAdd=()=>{

  const copy =[...mark]
  
    const add = { id: 4, name: "Priya", marks: 90 } 

   copy.push(add)

 setMark(copy)

}

const handleUpdate = (eid)=>{

     setMark((p)=>[...p].map((e,i)=>i==eid?{...e,marks:95}:e))
}


const handleDelete =(stdid)=>{

    const copy = [...stdid]


    const deletedatas = copy.filter((e,i)=>i !== stdid)


    setMark(deletedatas)


}


  return (
    <>
      <div className="bg-gray-200 h-145 p-7 flex justify-center gap-10 items-center"> 
        {mark.map((e,i)=>(
          <div className="bg-white flex flex-col p-8 rounded-2xl" key={(i)}>
        <p>{e.id}</p>
        <p>{e.name}</p>
        <p>{e.marks}</p>

        <button className="bg-green-300 p-4 w-40 flex justify-center items-center rounded-2xl"  onClick={()=>handleUpdate(i)}>Update</button>
        <button className="bg-red-300 p-4 w-40 flex justify-center items-center rounded-2xl" onClick={()=>handleDelete(i)}>Delete</button>

          </div>
     

        ))}

        <button className="bg-blue-300 p-4 w-40 flex justify-center items-center" onClick={handleAdd}>ADD</button>
      </div>
    </>
  );
}

export default Student;
