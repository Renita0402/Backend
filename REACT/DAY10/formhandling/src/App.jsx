
// import { useState } from "react"

// const App = () => {

//   const [task,setTask]=useState({usertask:"",userstatus:"",usermock:""})

//   const [saveData,setSaveData] = useState([])

//   const [editId,setEditId] = useState(null)

//   const handleChange = (e)=>{

//     setTask({...task,[e.target.name]:e.target.value})

//   }

//   const handlecheck = (e)=>{

//     e.preventDefault()

//     const copy = [...saveData]

//     copy.push(task)

//     setSaveData(copy)

//     alert("Your task is successfully added")

//     setTask({usertask:"",userstatus:"",usermock:""})

//   }

//   const handleEdit = (e,i)=>{

//     setTask(e)

//     setEditId(i)

//   }

//   const handleDelete = (userid)=>{

//     setSaveData((p)=>[...p].filter((e,i)=>i!==userid))

//   }

//   const handleUpdate = (e)=>{

//     e.preventDefault()

//     setSaveData((p)=>[...p].map((e,i)=>i==editId?{...e,...task}:e))

//     alert("Your task is successfully updated")

//     setTask({usertask:"",userstatus:"",usermock:""})

//     setEditId(null)

//   }

//   return (
//     <>
//       <div className="min-h-screen bg-gray-100 p-8">

//        <form className="bg-white max-w-md mx-auto p-6 my-30 rounded-xl shadow-lg flex flex-col gap-4 border 1 border-bg-black">
          
//           <input type="text"name="usertask"placeholder="Enter the Task"onChange={handleChange}value={task.usertask}/>

//           <input type="text"name="userstatus"placeholder="Enter the Status"onChange={handleChange}value={task.userstatus}/>

//           <input type="text"name="usermock"placeholder="Enter the Mock completion"onChange={handleChange} value={task.usermock}/>

//           {editId==null?
//             <button className="bg-black text-white p-2 shadow-2xl" onClick={handlecheck}>CheckHere</button>
//             :
//             <button className="bg-black text-white p-2 shadow-2xl" onClick={handleUpdate}>Update</button>
//           }

//         </form>

//         <div>

//           {saveData.length == 0 ? ("No Data") :

//             (saveData.map((e,i)=>(

//               <div key={i}>

//                 <h2>{e.usertask}</h2>

//                 <p>{e.userstatus}</p>

//                 <p>{e.usermock}</p>

//                 <button className="bg-black text-white p-2 shadow-2xl" onClick={()=>handleEdit(e,i)}>Edit</button>

//                 <button className="bg-black text-white p-2 shadow-2xl"onClick={()=>handleDelete(i)}>Delete</button>

//               </div>

//             )))

//           }

//         </div>

//       </div>
//     </>
//   )
// }

// export default App



import React, { useState } from 'react'

const App = () => {

const [form , setForm]=useState([{Name:"",Email:"",PhoneNo:""}])

const [saveform , setSaveform]=useState([])




const handleChange =(e)=>{

  setForm ({...form, [e.target.name]:e.target.value})

}


const handleClick =()=>{

  e.preventDefault()

const copy = [...saveform]

copy.push (form)

setSaveform(copy)

setForm ({Name:"",Email:"",PhoneNo:""})

}

  return (
    <>
      
  <div>
     
 <form>
  <input type="text"name="Name" placeholder='Enter the Name' onChange={handleChange} value={form.Name}/>

  <input type="text"email="Email" placeholder='Enter the Email' onChange={handleChange} value={form.Email}/>

  <input type="Number"number="Number" placeholder='Enter the Number'onChange={handleChange} value={form.PhoneNo}/>
 </form>
  

  <button onClick={handleClick}>Register</button>


  </div>
 
    </>
  )
}

export default App
