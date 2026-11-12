
const Studentprofile = () => {

const Student = {Name:"Renita",Age:20,Course:"ReactJs",City: "Chennai"}

  return (
    <>
      <div className="bg-red-200 p-5 mx-15 h-50 w-50 text-center">
        
        <h1>{Student.Name}</h1>   
        <h2>{Student.Age}</h2>
        <h2>{Student.Course}</h2>
        <h2>{Student.City}</h2>
      </div>
    </>
  )
}

export default Studentprofile
