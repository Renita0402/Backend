import { useState, useMemo } from "react";

const Employee = () => {

  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [sort, setSort] = useState("");
  const [theme, setTheme] = useState("light");

  const employee = [
    { id: "01", name: "Renita", department: "IT", salary: 80000 },
    { id: "02", name: "Renisha", department: "HR", salary: 60000 },
    { id: "03", name: "Reshma", department: "DA", salary: 65000 },
    { id: "04", name: "Raj", department: "DS", salary: 70000 },
    { id: "05", name: "Ram", department: "GM", salary: 80000 },
    { id: "06", name: "San", department: "Finance", salary: 50000 },
    { id: "07", name: "Pri", department: "TL", salary: 69000 },
    { id: "08", name: "Ravi", department: "SA", salary: 55000 },
    { id: "09", name: "Arun", department: "IT", salary: 40000 },
    { id: "10", name: "Bala", department: "DM", salary: 100000 },
  ];

 
  const departments = useMemo(() => {
    return [...new Set(employee.map((e) => e.department))];
  }, []);

  const filteredEmployees = useMemo(() => {

    let result = employee.filter((e) => {

      const searchMatch = e.name.toLowerCase().includes(search.toLowerCase());

      const departmentMatch = department === "All" || e.department === department;

      return searchMatch && departmentMatch;
    });

    if (sort === "low") {
      result = [...result].sort((a, b) => a.salary - b.salary);
    }

    if (sort === "high") {
      result = [...result].sort((a, b) => b.salary - a.salary);
    }

    return result;

  },
   [search, department, sort]);

  
  const totalSalary = useMemo(() => {
    return filteredEmployees.reduce((total, e) => total + e.salary, 0);}, [filteredEmployees]);

  const dark = theme === "dark";

  return (

    <div style={{backgroundColor: dark ? "#222" : "#fff", color: dark ? "#fff" : "#222",minHeight: "100vh", padding: "20px"}}>

      <h1>Employee Management</h1>

      <button onClick={() =>setTheme(dark ? "light" : "dark") }>{dark ? "Light Mode" : "Dark Mode"}</button>

      <h2>Total Employees: {filteredEmployees.length}</h2>

      <h2>Total Salary: ₹{totalSalary.toLocaleString("en-IN")} </h2>

      <input type="text"placeholder="Search employee..."value={search} onChange={(e) => setSearch(e.target.value)}/>

      <select value={department} onChange={(e) => setDepartment(e.target.value)} >
        <option value="All">All Departments</option>

        {departments.map((dept) => (
          <option key={dept} value={dept}>{dept} </option> ))}</select>

      <select value={sort} onChange={(e) => setSort(e.target.value)}>
        <option value="">Default Salary</option>
        <option value="low">Low to High</option>
        <option value="high">High to Low</option>
      </select>

      <h2>Employee List</h2>

      {filteredEmployees.length > 0 ? (filteredEmployees.map((e) => (
          <div key={e.id}>
            <h3>{e.name}</h3>
            <p>Department: {e.department}</p>
            <p>Salary: ₹{e.salary.toLocaleString("en-IN")}</p>
          </div> ))) : (<h3>No Employees Found</h3>
      )}
    </div>
  );
};
export default Employee;
