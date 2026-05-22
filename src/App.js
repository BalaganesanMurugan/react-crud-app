import React, { useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    const employeeData = { name, role };

    if (editIndex !== null) {
      const updatedEmployees = [...employees];
      updatedEmployees[editIndex] = employeeData;
      setEmployees(updatedEmployees);
      setEditIndex(null);
    } else {
      setEmployees([...employees, employeeData]);
    }

    setName("");
    setRole("");
  };

  const handleEdit = (index) => {
    setName(employees[index].name);
    setRole(employees[index].role);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const filteredEmployees = employees.filter(
      (_, i) => i !== index
    );
    setEmployees(filteredEmployees);
  };

  return (
    <div className="container">
      <h1>Employee CRUD App</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
        />

        <button type="submit">
          {editIndex !== null ? "Update" : "Add"}
        </button>
      </form>

      <div className="employee-list">
        {employees.map((emp, index) => (
          <div className="card" key={index}>
            <h3>{emp.name}</h3>
            <p>{emp.role}</p>

            <button onClick={() => handleEdit(index)}>
              Edit
            </button>

            <button onClick={() => handleDelete(index)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;