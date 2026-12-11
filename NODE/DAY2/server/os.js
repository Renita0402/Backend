import  os from "os"


console.log(os.hostname())

console.log(os.platform())

console.log(os.arch())

console.log(os.machine())

const bytesperGB = 1024 * 2

const freeMemory = os.freemem() / bytesperGB

console.log (freeMemory)