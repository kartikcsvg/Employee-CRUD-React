import { useState } from "react";
import "./App.css";

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [salary, setSalary] = useState("");
  const [editId, setEditId] = useState(null);

  const clearForm = () => {
    setName("");
    setEmail("");
    setSalary("");
    setEditId(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !salary) {
      alert("Please fill in all fields.");
      return;
    }
    if (Number(salary) < 0) {
      alert("Salary cannot be negative.");
      return;
    }

    if (editId !== null) {
      setEmployees((current) =>
        current.map((employee) =>
          employee.id === editId
            ? { ...employee, name: name.trim(), email: email.trim(), salary: Number(salary) }
            : employee
        )
      );
    } else {
      setEmployees((current) => [
        ...current,
        { id: Date.now(), name: name.trim(), email: email.trim(), salary: Number(salary) }
      ]);
    }
    clearForm();
  };

  const handleEdit = (employee) => {
    setName(employee.name);
    setEmail(employee.email);
    setSalary(String(employee.salary));
    setEditId(employee.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      setEmployees((current) => current.filter((employee) => employee.id !== id));
      if (editId === id) clearForm();
    }
  };

  return (
    <main className="container">
      <header className="page-header">
        <p className="eyebrow">REACT.JS PRACTICAL</p>
        <h1>Employee Management</h1>
        <p className="subtitle">Add, view, update and manage employee records.</p>
      </header>

      <section className="panel">
        <h2>{editId !== null ? "Update Employee" : "Add Employee"}</h2>
        <form onSubmit={handleSubmit} className="employee-form">
          <label>
            Employee Name
            <input type="text" placeholder="Enter employee name" value={name}
              onChange={(event) => setName(event.target.value)} required />
          </label>
          <label>
            Email Address
            <input type="email" placeholder="Enter email address" value={email}
              onChange={(event) => setEmail(event.target.value)} required />
          </label>
          <label>
            Salary
            <input type="number" min="0" step="0.01" placeholder="Enter salary" value={salary}
              onChange={(event) => setSalary(event.target.value)} required />
          </label>
          <div className="form-actions">
            <button className="primary-btn" type="submit">
              {editId !== null ? "Update Employee" : "Add Employee"}
            </button>
            <button className="secondary-btn" type="button" onClick={clearForm}>Clear</button>
          </div>
        </form>
      </section>

      <section className="panel">
        <div className="list-heading">
          <h2>Employee List</h2>
          <span className="count">{employees.length} {employees.length === 1 ? "employee" : "employees"}</span>
        </div>
        {employees.length === 0 ? (
          <p className="empty-state">No employees added yet. Use the form above to add your first employee.</p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr><th>ID</th><th>Name</th><th>Email</th><th>Salary</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {employees.map((employee, index) => (
                  <tr key={employee.id}>
                    <td>{index + 1}</td>
                    <td>{employee.name}</td>
                    <td>{employee.email}</td>
                    <td>{Number(employee.salary).toLocaleString("en-IN", { style: "currency", currency: "INR" })}</td>
                    <td className="row-actions">
                      <button className="edit-btn" onClick={() => handleEdit(employee)}>Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(employee.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <footer>Employee CRUD • Built with React and Vite</footer>
    </main>
  );
}

export default App;
