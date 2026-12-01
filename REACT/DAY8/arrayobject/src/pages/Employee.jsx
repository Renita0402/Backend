import { useState } from "react";


const Employee = () => {

const [emp , setEmp]=useState([
  { id: 1, name: "Arun", salary: 25000 },
  { id: 2, name: "Bala", salary: 45000 },
  { id: 3, name: "Kumar", salary: 60000 },
  { id: 4, name: "Vijay", salary: 35000 },
  { id: 5, name: "Priya", salary: 55000 }
])

// const addbtn =()=>{

//   const copy = [...emp]

//   const add = {id:6, name:"Renita",salary:65000}

//   copy.push(add)

// setEmp(copy)


const filterbtn=()=>{

  let copy=[...emp]
  
  const pro = copy.filter((e,i)=>e.salary>40000)

setEmp (pro)  

}

  return (
    <>
      <div className="bg-red-100 flex p-7 gap-10 justify-center min-h-screen items-center flex-col"> 
        <div className="grid grid-cols-3 gap-6">
    {emp.map((e,i)=>(
        <div className="bg-white flex p-10 rounded-2xl gap-6 flex-wrap "  key={i}>
    <p>{e.id}</p>
    <p>{e.name}</p>
    <p>{e.salary}</p>

  
        </div>
    ))}

<div className="flex justify-center mt-8">
<button className="bg-black text-white p-1 rounded-xl w-30" onClick={filterbtn}>Filter data</button>


</div>
        </div>   
      </div>


    </>
  );
}

export default Employee;
