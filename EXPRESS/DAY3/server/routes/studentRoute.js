import express from "express"

import { getStudentsData, addStudent, getById,} from "../controller/studentControl.js"

const sturoutes = express.Router()

sturoutes.get("/students", getStudentsData)

sturoutes.post("/students", addStudent)

sturoutes.get("/students/:id", getById)

export default sturoutes