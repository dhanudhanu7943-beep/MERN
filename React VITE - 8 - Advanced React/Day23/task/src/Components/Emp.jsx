import { useState } from "react";

const Emp = () => {
  const [detail, setDetail] = useState("");
  const [department, setDepartment] = useState("All");

  const emp = [
    { id: 1, name: "Arun", department: "Python", salary: 30000 },
    { id: 2, name: "Abisheik", department: "N&D", salary: 9000 },
    { id: 3, name: "Beena", department: "DS", salary: 3000 },
    { id: 5, name: "Charlie", department: "IT", salary: 2000 },
    { id: 6, name: "Dhanush", department: "AI", salary: 51000 },
    { id: 9, name: "Monica", department: "CS", salary: 5000 },
    { id: 8, name: "Dhanam", department: "IT", salary: 38060 },
    { id: 7, name: "Bhuvi", department: "DA", salary: 30000 },
    { id: 10, name: "Anbupriya", department: "DS", salary: 35000 },
  ];

  const filteredEmp = emp.filter(
    (item) =>
      item.name.toLowerCase().includes(detail.toLowerCase()) &&
      (department === "All" || item.department === department)
  );

  return (
    <>
      <input
        type="text"
        placeholder="Search"
        value={detail}
        onChange={(e) => setDetail(e.target.value)}
      />

      <select
        value={department}
        onChange={(e) => setDepartment(e.target.value)}
      >
        <option value="All">All Department</option>
        <option value="IT">IT</option>
        <option value="CS">CS</option>
        <option value="DA">DA</option>
        <option value="N&D">N&D</option>
        <option value="Python">Python</option>
        <option value="DS">DS</option>
        <option value="AI">AI</option>
      </select>

      {filteredEmp.map((item) => (
        <div key={item.id}>
          <h3>{item.name}</h3>
          <p>Department: {item.department}</p>
          <p>Salary: {item.salary}</p>
        </div>
      ))}
    </>
  );
};

export default Emp;