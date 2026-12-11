import path from "path"

import fs from "fs"



// // file path

// const filepath = path.join("reports","student.csv")
// console.log(filepath)

// // file name

// const filename = path.basename(filepath)
// console.log(filename)


// // file folder name 

// const dir = path.dirname(filepath)
// console.log(dir)  


// // file extension Name 

// const extname = path.extname(filepath)
// console.log(extname)

// // Absolute path

// const fullpath = path.resolve("reports","student.csv")
// console.log(fullpath)



const filepath = path.resolve("reports", "student.txt")
console.log(filepath)

// file write

fs.writeFile(filepath, "NAME: Renita\n",{flag:"wx"},()=>{
    console.log("File created")
})


fs.readFile(filepath,"utf-8",(err,data)=>{
     console.log(data)
})