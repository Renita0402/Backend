
import { useState, useEffect } from "react";

const Crud = () => {

  const [obj, setObj] = useState({name: "",email: "",age: "",course: ""});

  const [saveData, setSaveData] = useState([]);

  const [editId, setEditId] = useState(null);

  useEffect(() => {

    const data = localStorage.getItem("students");

    if (data) {
      setSaveData(JSON.parse(data));
    }

  }, []);

  useEffect(() => {

    localStorage.setItem("students", JSON.stringify(saveData));

  }, [saveData]);

  const handleChange = (e) => {
    setObj({...obj,[e.target.name]: e.target.value});
  };

  const handleAdd = (e) => {
   e.preventDefault();

    const copy = [...saveData];

    copy.push(obj);

    setSaveData(copy);

    alert("Student Successfully Added");

    setObj({name: "",email: "",age: "",course: "" });
  };

  const handleEdit = (e, i) => {

    setObj(e);
    setEditId(i);

  };

  const handleDelete = (userid) => {

    setSaveData((p) =>[...p].filter((e, i) => i !== userid));

  };

  const handleUpdate = (e) => {

    e.preventDefault();

    setSaveData((p) => [...p].map((e, i) => i === editId ? { ...e, ...obj } : e));

    alert("Student Successfully Updated");

    setObj({name: "",email: "",age: "",course: ""});

    setEditId(null);

  };
  return (
    <>
      <h1>Student Details</h1>

      <form>

        <input type="text"name="name"placeholder="Enter Student Name" value={obj.name}onChange={handleChange} />
        <input type="email"name="email"placeholder="Enter Email"value={obj.email} onChange={handleChange}/>
        <input type="number" name="age" placeholder="Enter Age" value={obj.age}onChange={handleChange} />
        <input type="text"name="course"placeholder="Enter Course" value={obj.course}onChange={handleChange}/>

        {editId === null?
          <button onClick={handleAdd}> Add Student</button> :
          <button onClick={handleUpdate}>  Update Student</button>
        }
      </form>

      <div>

        {saveData.length === 0 ? (<p>No Data Found</p> ) : (
          saveData.map((e, i) => (
            <div key={i}>
              <h2>{i + 1}</h2>
              <h3>{e.name}</h3>
              <p> {e.email}</p>
              <p> {e.age}</p>
              <p>{e.course}</p>
              <button onClick={() => handleEdit(e, i)}> Edit</button>
              <button onClick={() => handleDelete(i)}>Delete </button>
            </div>
          ))
        )}
      </div>
    </>
  );
};

export default Crud;
