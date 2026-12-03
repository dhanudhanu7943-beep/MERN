


import { useState, useRef, useEffect } from "react";

const Studentform = () => {

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);

  const [students, setStudents] = useState([]);

  // Automatically focus Name input
  useEffect(() => {
    nameRef.current.focus();
  }, []);

  
  const handleAdd = () => {

    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const age = ageRef.current.value;

    if (!name || !email || !age) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      email: email,
      age: age
    };

    setStudents((prev) => [...prev, newStudent]);

    
    nameRef.current.value = "";
    emailRef.current.value = "";
    ageRef.current.value = "";

    
    nameRef.current.focus();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow-lg">

        <h1 className="text-2xl font-bold text-center mb-6">
          Student Registration
        </h1>

        <div className="space-y-4">

          <input
            ref={nameRef}
            type="text"
            placeholder="Enter Name"
            className="w-full border p-3 rounded-lg outline-none focus:ring-2"
          />

          <input
            ref={emailRef}
            type="email"
            placeholder="Enter Email"
            className="w-full border p-3 rounded-lg outline-none focus:ring-2"
          />

          <input
            ref={ageRef}
            type="number"
            placeholder="Enter Age"
            className="w-full border p-3 rounded-lg outline-none focus:ring-2"
          />

          <button
            onClick={handleAdd}
            className="w-full bg-blue-600 text-white py-3 rounded-lg"
          >
            Add Student
          </button>

        </div>

      </div>

      

      <div className="max-w-2xl mx-auto mt-8">

        <h2 className="text-xl font-bold mb-4">
          Student Details
        </h2>

        {students.length === 0 ? (
          <p className="text-gray-500">No Students Found</p>
        ) : (

          <div className="grid gap-4">

            {students.map((student) => (

              <div
                key={student.id}
                className="bg-white p-4 rounded-lg shadow"
              >
                <h3 className="font-bold text-lg">
                  {student.name}
                </h3>

                <p className="text-gray-600">{student.email}</p>

                <p className="text-gray-600">
                  Age: {student.age}
                </p>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
};

export default Studentform;