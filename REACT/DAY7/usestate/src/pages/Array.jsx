
import { useState } from "react"

const Array = () => {

  const [ar, setAr] = useState(["Titan", "Fastrack", "Rolex", "Smartwatch"])

  const handleClick = () => {
    let copy = [...ar]
    copy.push("Casio", "Fossil")
    setAr(copy)
  }

  const handleUpdate = (cid) => {
    let copy = [...ar]
    copy[cid] = "Joker&witch"
    setAr(copy)
  }

  const handleDelete = (wid) => {
    let copy = [...ar]
    const del = copy.filter((e, i) => i !== wid)
    setAr(del)
  }

  return (
    <>
      <div className="bg-purple-200 min-h-screen p-5">

        <h1 className="text-center p-4 font-bold text-2xl">Collection of Watches</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {ar.map((e, i) => (
            <div key={i} className="bg-gray-100 shadow-xl rounded-xl p-6 hover:bg-gray-300">

              <p className="text-center font-bold text-xl mb-5">{e} </p>

              <div className="flex justify-center gap-3">

                <button className="bg-orange-200 p-3 w-24 rounded-2xl font-bold hover:bg-red-300"onClick={() => handleUpdate(i)}> Update</button>

                <button className="bg-orange-200 p-3 w-24 rounded-2xl font-bold hover:bg-red-300"onClick={() => handleDelete(i)} >Delete</button>

              </div>

            </div>
          ))}

        </div>

        <div className="flex justify-center mt-10">
          <button
            className="bg-orange-200 p-3 w-60 rounded-2xl font-bold hover:bg-red-300"
            onClick={handleClick}
          >
            Click To Add
          </button>
        </div>

      </div>
    </>
  )
}

export default Array











