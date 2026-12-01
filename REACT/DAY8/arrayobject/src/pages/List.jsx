
import { useState } from "react";

const List = () => {

  const [task, setTask] = useState("");
  
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, task]);
    setTask("");
  };

  return (
    <div className="bg-gray-100 min-h-screen flex flex-col items-center p-10">

      <h1 className="text-3xl font-bold mb-6">Todo List </h1>

      <div className="flex gap-3">

        <input type="text"value={task}onChange={(e) => setTask(e.target.value)}className="border p-3 rounded-lg"/>

        <button onClick={addTask}className="bg-blue-500 text-white px-6 rounded-lg">Add Task</button>

      </div>

      <div className="mt-6">

        {tasks.map((e, i) => (
          <h2 key={i} className="bg-white p-3 rounded-lg mb-3">{e} </h2>
        ))}

      </div>

    </div>
  );
};

export default List;
