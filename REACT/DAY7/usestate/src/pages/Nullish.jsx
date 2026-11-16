import { useState } from "react"

const Nullish = () => {
  const [emp, setEmp] = useState({Name:"Renita",Age:0,City:"null", Phone:"undefined" })

  const btnclick = () => {
    setEmp(undefined)
  }

  return (
    <div className="bg-gray-300 min-h-screen p-10 flex justify-center items-center flex-col gap-5 ">
      <h1 className="font-bold">{ emp?.Phone ?? "Not Available"}</h1>

      <button className="bg-black text-white p-1 rounded-2xl" onClick={btnclick}>Click Here</button>
    </div>
  )
}

export default Nullish