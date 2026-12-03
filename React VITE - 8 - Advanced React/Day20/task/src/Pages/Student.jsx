
import { useState, useEffect, useRef } from "react";

const Student = () => {

  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);
  const courseRef = useRef(null);

  // Get data from Local Storage
  useEffect(() => {
    const savedData = JSON.parse(
      localStorage.getItem("students") || "[]"
    );

    setStudents(savedData);
  }, []);

  // Save data to Local Storage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Add and Update
  const handleSubmit = () => {

    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const age = ageRef.current.value.trim();
    const course = courseRef.current.value.trim();

    if (!name || !email || !age || !course) {
      alert("Please fill all fields");
      return;
    }

    if (Number(age) <= 0) {
      alert("Enter valid age");
      return;
    }

    if (editId !== null) {

      const updated = students.map((e) =>
        e.id === editId
          ? { ...e, name, email, age, course }
          : e
      );

      setStudents(updated);
      setEditId(null);

    } else {

      const newStudent = {
        id: crypto.randomUUID(),
        name,
        email,
        age,
        course
      };

      setStudents([...students, newStudent]);
    }

    clearInputs();
  };

  // Clear Inputs
  const clearInputs = () => {
    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";
    courseRef.current.value = "";

    nameRef.current.focus();
  };

  // Edit
  const handleEdit = (id) => {

    const selected = students.find((e) => e.id === id);

    nameRef.current.value = selected.name;
    emailRef.current.value = selected.email;
    ageRef.current.value = selected.age;
    courseRef.current.value = selected.course;

    setEditId(id);
    nameRef.current.focus();
  };

  // Delete
  const handleDelete = (id) => {

    const updated = students.filter((e) => e.id !== id);

    setStudents(updated);

    if (editId === id) {
      setEditId(null);
      clearInputs();
    }
  };

  return (
    <>

      <div className="max-w-3xl mx-auto mt-10 p-5">

        <h1 className="text-3xl font-bold text-center mb-5">
          Student Management System
        </h1>

        

        <div className="border p-5 rounded-xl shadow mb-5">

          <input
            ref={nameRef}
            type="text"
            placeholder="Enter Name"
            className="border p-2 rounded w-full mb-3"
          />

          <input
            ref={emailRef}
            type="email"
            placeholder="Enter Email"
            className="border p-2 rounded w-full mb-3"
          />

          <input
            ref={ageRef}
            type="number"
            placeholder="Enter Age"
            className="border p-2 rounded w-full mb-3"
          />

          <input
            ref={courseRef}
            type="text"
            placeholder="Enter Course"
            className="border p-2 rounded w-full mb-3"
          />

          <button
            onClick={handleSubmit}
            className="bg-blue-500 text-white px-5 py-2 rounded"
          >
            {editId !== null ? "Update" : "Add Student"}
          </button>

          {editId !== null && (
            <button
              onClick={() => {
                setEditId(null);
                clearInputs();
              }}
              className="bg-gray-500 text-white px-5 py-2 rounded ml-2"
            >
              Cancel
            </button>
          )}

        </div>

        
        <h2 className="text-xl font-bold mb-4">
          Total Students: {students.length}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          {students.map((e) => (

            <div
              key={e.id}
              className="border p-4 rounded-xl shadow"
            >

              <h2 className="font-bold text-lg">
                {e.name}
              </h2>

              <p>Email: {e.email}</p>
              <p>Age: {e.age}</p>
              <p>Course: {e.course}</p>

              <div className="flex gap-3 mt-3">

                <button
                  onClick={() => handleEdit(e.id)}
                  className="bg-yellow-500 px-4 py-2 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(e.id)}
                  className="bg-red-500 text-white px-4 py-2 rounded"
                >
                  Delete
                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </>

  );
};

export default Student;
