import React from 'react'

const Studentlist = () => {

const stdNames = ["Renita","Ren","San","Ram"]


  return (
    <>
<div className='bg-red-400 p-5 my-15 h-50 w-50 text-center'>

        <ul>

       {stdNames.map((e,i) => (
          <li key={i}>{i+1.} {e}</li>
        ))}

      </ul>

  
</div>



     </>
  )
}

export default Studentlist

