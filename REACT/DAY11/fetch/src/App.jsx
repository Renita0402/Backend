
// import { useEffect, useState } from "react"



// import Timers from "./components/Timers";

// const App = () => {

//    const [show, setShow] = useState([])

//   const Api = async () => {
//     try {
//       const data = await fetch("https://dummyjson.com/products")

//       const parsedata = await data.json()

//       setShow(parsedata.products)

//     } catch (error) {
//       console.log(error)
//     }
//   }

//   useEffect(() => {
//     Api()
//   }, [])

//   return (
//     <>
//       <div>
//         {show.map((e, i) => (
//           <div key={e.id}>
//             <h1>{e.title}</h1>
//             <p>{e.price}</p>
//              <img src={e.images} width="100px" />
//           </div>
//         ))}
//       </div>

//          <Timers/>
//     </>
//   )
// }

// export default App;



import { useEffect, useState } from "react"

const App = () => {

  const [show, setShow] = useState([])
  const [search, setSearch] = useState("")

  const Api = async () => {
    try {
      const data = await fetch("https://dummyjson.com/products")

      const parsedata = await data.json()

      setShow(parsedata.products)

    } catch (error) {
      console.log(error)
    }
  }

  const handlechange = (e) => {
    setSearch(e.target.value)
  }

  let searchproduct = [...show]

  if (search) {
    searchproduct = searchproduct.filter((e, i) =>
       e.title.toLowerCase().includes(search.toLowerCase())
    )
  }

  useEffect(() => {
    Api()
  }, [])

  return (
    <>
      <div>
        <input type="text" placeholder="Search......" onChange={handlechange} />
      </div>

      <div>
        {searchproduct.length === 0 ? (<p>No datas Found</p>) : (searchproduct.map((e, i) => (
            <div key={e.id}>
              <h3>{e.title}</h3>
              <p>{e.category}</p>
              <p>{e.price}</p>
              <img src={e.images} width="100px" />
             
            </div>
          ))
        )}
      </div>
    </>
  )
}

export default App
