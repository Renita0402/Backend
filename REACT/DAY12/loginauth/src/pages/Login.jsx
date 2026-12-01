import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"


const Login = () => {

const navigate = useNavigate()

const [savedata, setSaveData] = useState({useremail: "",userpassword: "" })

  const handlechange = (e) => {
    setSaveData((p) => ({ ...p, [e.target.name]: e.target.value }))
  }

  const handlesubmit = (e) => {

    e.preventDefault()

    if (!savedata.useremail || !savedata.userpassword) {
      alert("Please fill the form")
      return
    }

    let getDatas = JSON.parse(localStorage.getItem("infodata")) || []

    const checkEmail = getDatas.find((e) => e.useremail === savedata.useremail && e.userpassword === savedata.userpassword)

    if (!checkEmail) {
      alert("Please Enter Valid Email and Password")
      return
    }

  localStorage.setItem("isActive", JSON.stringify(checkEmail))

    alert("Login Successfully")

    setSaveData({ useremail: "",userpassword: ""})

     navigate("/dashboard")
  }

  return (

    <>
      <div>

        <form onSubmit={handlesubmit}> 
        
          <input type="email"value={savedata.useremail} name="useremail"onChange={handlechange} placeholder="Enter the Email"/>

          <input type="password"value={savedata.userpassword}name="userpassword"onChange={handlechange}placeholder="Enter the Password"/>

          <input type="submit" value ="Login"/>

        </form>

   <p>If you are not registered <Link to="/register">Register</Link></p> 
      </div>
    </>
  )
}

export default Login
