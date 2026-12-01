import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Register = () => {

  const [savedata, setSaveData] = useState({username: "",useremail: "",userpassword: "" })

  const navigate = useNavigate()

  const handlechange = (e) => {
    setSaveData((p) => ({ ...p, [e.target.name]: e.target.value }))
  }

  const handlesubmit = (e) => {

    e.preventDefault()


    if (!savedata.username || !savedata.useremail || !savedata.userpassword) {
      alert("Please fill the form")
      return
    }

    const obj = { username: savedata.username,useremail: savedata.useremail,userpassword: savedata.userpassword }

    let getDatas = JSON.parse(localStorage.getItem("infodata")) || []

    const checkEmail = getDatas.find((e) => e.useremail === savedata.useremail)

    if (checkEmail) {
      alert("Already your Email Has Been Register")
      return
    }

    getDatas.push(obj)

    localStorage.setItem("infodata", JSON.stringify(getDatas))

    console.log("Saved data:", localStorage.getItem("infodata"))

    alert("Register Successfully")

    setSaveData({username: "", useremail: "",userpassword: ""})

     navigate("/")
  }

  return (
    <>
      <div>
        <form onSubmit={handlesubmit}>

          <input type="text"value={savedata.username}name="username"onChange={handlechange}placeholder="Enter the Name" />
          <input type="email"value={savedata.useremail} name="useremail"onChange={handlechange} placeholder="Enter the Email"/>
          <input type="password"value={savedata.userpassword}name="userpassword"onChange={handlechange}placeholder="Enter the Password"/>
           <input type="submit" value= "Register" />

        </form>



    <p>If your Already have Register <Link to="/">Login</Link></p>

      </div>
    </>
  )
}

export default Register
