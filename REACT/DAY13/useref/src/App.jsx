import { useRef } from "react";

const App = () => {

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const datas = {
      username: nameRef.current.value,
      useremail: emailRef.current.value,
      userage: ageRef.current.value
    };

    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";

    nameRef.current.focus();
  };

  return (
    <>
     <div className="">
       <form onSubmit={handleSubmit}>

        <input type="text"placeholder="Enter Name"ref={nameRef}required/>
        <input type="email"placeholder="Enter Email"ref={emailRef}required/>
        <input type="number"placeholder="Enter Age"ref={ageRef} required/>

        <button type="submit">Submit</button>

      </form>
     </div>
    </>
  );
};

export default App; 