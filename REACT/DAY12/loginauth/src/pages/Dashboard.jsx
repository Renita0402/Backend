import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";



const Dashboard = () => {

 const navigate = useNavigate()
  const [userdatas,setUserData] = useState({})

    const getdata = ()=>{

        const dataedukaporen = JSON.parse(localStorage.getitem('isActive'))

        if(!dataedukaporen ){
            alert("your A Not Valid persorn")

        navigate("/")

        return
    
   
    setUserData(dataedukaporen)

        }

}


  const handleClick = () => {

   localStorage.removeItem("isActive")
   naviogate("/")
   
 };

 useEffect(()=>{
  getData()
 },[])

  return (
    <>
      <div>
        <h2>{userdatas.username}</h2>
        <p>{userdatas.useremail}</p>
        <p>{userdatas.id}</p>
      </div>

      <button onClick={handleClick}>Logout</button>
    </>
  )
}

export default Dashboard
