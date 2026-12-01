import { useState } from "react";


const Todo = () => {

  const [data,setData]=useState("")
  const [savedata,setSaveData] = useState([])

  const [editid,setEditId] = useState(null)

  const handlechange = (e)=>{

    setData(e.target.value)

  }

const handleclick = ()=>{

    const ren ={id:Date.now(),data}

    setSaveData((p)=>[...p,ren])

    setData("")
}

const handleEdit = (e,eid)=>{


setData(e)
  setSaveData(eid)
}


const handleDelete = ()=>{

}



  return (
    <>
  <div className="bg-purple-100 min-h-screen p-10">

  <div className="flex justify-center gap-3">

    <input value={data} className="border bg-white w-80 rounded p-2"type="text" onChange={handlechange}/>

    <button className="bg-black text-white px-5 py-2 rounded"onClick={handleclick}>Click Here</button>



  </div>

  <div className="flex flex-wrap justify-center gap-5 mt-10">

    {
    savedata.map((e,i) => (
      <div key={i} className="bg-white p-5 w-60 rounded-xl shadow">

        <p>{e.id}</p>
        <p>{e.data}</p>
        
    <button className="bg-black text-white px-5 py-2 rounded" onClick={()=>handleEdit(e,i)}>Edit</button>
    <button className="bg-black text-white px-5 py-2 rounded" onClick ={()=>handleDelete(i)}>Delete</button>

      </div>
    ))}

  </div>

</div>
        
    </>
  );
}

export default Todo;
