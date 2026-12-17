// import express from "express"
// import dotenv from "dotenv"
// import cors from "cors"

// dotenv.config()

// const app = express()

// const PORT = process.env.PORT || 3000

// app.use(cors())

// app.use(express.json())

// app.get("/api/user",(req,res)=>{
//     console.log(req);
    
//     res.send("api working")
// })


// app.listen(PORT,()=>{
//     console.log(`Server Running on http://localhost:${PORT}`);
    
// })


import express from "express"
import dotenv from "dotenv"
import cors from "cors"

import sturoutes from "./routes/studentRoute.js"

dotenv.config()

const server = express()

server.use(cors())
server.use(express.json())

server.use("/api", sturoutes)

const PORT = process.env.PORT || 5000

server.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`)
})

	// http://localhost:5000/api/students
    // http://localhost:5000/api/students
    // http://localhost:5000/api/students/ID
