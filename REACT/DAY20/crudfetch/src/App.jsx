import Crud from "./components/Crud";


import { useEffect, useState } from "react";

const App = () => {

  const [show, setShow] = useState([]);
  const [search, setSearch] = useState("");

  const Api = async () => {
    try {

      const data = await fetch("https://jsonplaceholder.typicode.com/users");
      const parsedata = await data.json();
      setShow(parsedata);

      } catch (error) {
      console.log(error.message);
    }
  };

  const handlechange = (e) => {
    setSearch(e.target.value);
  }

  let searchuser = [...show];

  if (search) {

    searchuser = searchuser.filter((e, i) =>
      e.name.toLowerCase().includes(search.toLowerCase())
    );

  }
  useEffect(() => {
    Api();
  }, []);

  return (
    <>
 
     <Crud />
    
      <h2>USER DETAILS</h2>

      <div>

        <input type="text"placeholder="Search User..."value={search}onChange={handlechange} />

        <button onClick={Api}>Refresh </button>

      </div>
        <div>

        
  {searchuser.length === 0 ? (<p>No Data Found</p>) : (searchuser.map((e, i) => (
      <div key={e.id}>
        <h3>User ID: {e.id}</h3>
        <p>Name: {e.name}</p>
        <p>Email: {e.email}</p>
        <p>Phone: {e.phone}</p>
        <p>City: {e.address.city}</p>
        <p>Company: {e.company.name}</p>
      </div>
    ))
  )}

      </div>         
      
     

    </>
  );
}

export default App;

