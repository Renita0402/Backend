import React, { useState } from "react";

const Hooks = () => {
  const [count, setCount] = useState(0);

  return (
      <div className="bg-yellow-50 flex justify-center items-center  flex-col gap-10 p-10 h-100">
      <h1>Count: {count}</h1>

  
    <div>
        <button  className="bg-black text-white p-1 rounded w-50 hover:bg-green-700 hover:text-black"  onClick={() => setCount(count + 1)}>Increment</button>

      <button className="bg-black text-white p-1 rounded w-50 hover:bg-red-300 hover:text-black"   onClick={() => setCount(count - 1)}> Decrement </button>

      <button className="bg-black text-white p-1 rounded w-50 hover:bg-amber-300 hover:text-black"  onClick={() => setCount(0)}> Reset </button>
      </div>

    </div>

  
  );
}

export default Hooks; 