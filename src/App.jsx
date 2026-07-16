import React, { useEffect, useState } from "react";
import "./App.css";

function App() {

  // Form State
  const [student, setStudent] = useState({
    name: "",
    city: "",
    contact: "",
    address: "",
    country: "",
    grid: "",
  });

  // Students Data
  const [students, setStudents] = useState([]);

  // Edit Index
  const [editIndex, setEditIndex] = useState(null);

  // Success Message
  const [message, setMessage] = useState("");

  // Errors State
  const [errors, setErrors] = useState({});

  // Load data from LocalStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
    // Clear error for this field as user types
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!student.name.trim()) newErrors.name = "Name is required";
    else if (!/^[a-zA-Z\s]+$/.test(student.name)) newErrors.name = "Only letters and spaces allowed";

    if (!student.city.trim()) newErrors.city = "City is required";
    else if (!/^[a-zA-Z\s]+$/.test(student.city)) newErrors.city = "Only letters and spaces allowed";

    if (!student.contact.trim()) newErrors.contact = "Contact is required";
    else if (!/^\d{10}$/.test(student.contact)) newErrors.contact = "Must be exactly 10 digits";

    if (!student.address.trim()) newErrors.address = "Address is required";

    if (!student.country.trim()) newErrors.country = "Country is required";
    else if (!/^[a-zA-Z\s]+$/.test(student.country)) newErrors.country = "Only letters and spaces allowed";

    if (!student.grid.trim()) newErrors.grid = "GRID is required";
    else if (!/^[a-zA-Z0-9]+$/.test(student.grid)) newErrors.grid = "Must be alphanumeric";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    let updatedStudents = [];

    // Update Student
    if (editIndex !== null) {

      updatedStudents = [...students];
      updatedStudents[editIndex] = student;

      setEditIndex(null);

      setMessage("Student Updated Successfully!");

    } else {

      // Add Student
      updatedStudents = [...students, student];

      setMessage("Student Added Successfully!");
    }

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );

    // Clear Form
    setStudent({
      name: "",
      city: "",
      contact: "",
      address: "",
      country: "",
      grid: "",
    });
    setErrors({});

    // Hide Success Message
    setTimeout(() => {
      setMessage("");
    }, 2000);
  };

  // Edit Student
  const handleEdit = (index) => {
    setStudent(students[index]);
    setEditIndex(index);
  };

  // Delete Student
  const handleDelete = (index) => {

    const updatedStudents = students.filter(
      (item, i) => i !== index
    );

    setStudents(updatedStudents);

    localStorage.setItem(
      "students",
      JSON.stringify(updatedStudents)
    );
  };

  // Clear All Records
  const clearAll = () => {

    if (window.confirm("Delete all student records?")) {

      setStudents([]);

      localStorage.removeItem("students");
    }
  };

  return (    <div className="container">

      {/* Heading */}
      <h1>Student Information System</h1>

      {/* Success Message */}
      {message && (
        <p className="success">{message}</p>
      )}

      {/* Student Form */}
      <form className="student-form" onSubmit={handleSubmit} noValidate>

        <div className="row">
          <div className="input-group">
            <input type="text" name="name" placeholder="Student Name" value={student.name}
              onChange={handleChange} className={errors.name ? "input-error" : ""} />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="input-group">
            <input type="text" name="city" placeholder="City" value={student.city}
              onChange={handleChange} className={errors.city ? "input-error" : ""} />
            {errors.city && <span className="error-text">{errors.city}</span>}
          </div>
        </div>

        <div className="row">
          <div className="input-group">
            <input type="text" name="contact" placeholder="Contact Number" value={student.contact}
              onChange={handleChange} maxLength="10" className={errors.contact ? "input-error" : ""} />
            {errors.contact && <span className="error-text">{errors.contact}</span>}
          </div>

          <div className="input-group">
            <input type="text" name="country" placeholder="Country" value={student.country}
              onChange={handleChange} className={errors.country ? "input-error" : ""} />
            {errors.country && <span className="error-text">{errors.country}</span>}
          </div>
        </div>

        <div className="row">
          <div className="input-group">
            <input type="text" name="grid" placeholder="GRID" value={student.grid}
              onChange={handleChange} className={errors.grid ? "input-error" : ""} />
            {errors.grid && <span className="error-text">{errors.grid}</span>}
          </div>
        </div>

        <div className="input-group" style={{marginBottom: "20px"}}>
          <textarea name="address" placeholder="Address" value={student.address}
            onChange={handleChange} className={errors.address ? "input-error" : ""} style={{marginBottom: "0"}} />
          {errors.address && <span className="error-text">{errors.address}</span>}
        </div>

        <button type="submit">
          {editIndex !== null ? "Update Student" : "Add Student"}
        </button>

      </form>

      {/* Student Records */}
      <div className="table-section">

        <div className="table-header">
          <h2>Student Records</h2>

          <button type="button" className="clear-btn"
            onClick={clearAll}>Clear All
          </button>
        </div>

        <div className="table-container">
          <table>

            <thead>
              <tr>
                <th>Name</th>
                <th>City</th>
                <th>Contact</th>
                <th>Address</th>
                <th>Country</th>
                <th>GRID</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {students.length > 0 ? (

                students.map((item, index) => (

                  <tr key={index}>

                    <td>{item.name}</td>
                    <td>{item.city}</td>
                    <td>{item.contact}</td>
                    <td>{item.address}</td>
                    <td>{item.country}</td>
                    <td>{item.grid}</td>

                    <td>
                      <div className="action-buttons">
                        <button type="button" className="edit-btn"
                          onClick={() => handleEdit(index)}>Edit
                        </button>

                        <button type="button" className="delete-btn"
                          onClick={() => handleDelete(index)}>Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))

              ) : (

                <tr>
                  <td colSpan="7" style={{textAlign: "center"}}>
                    No Student Records Available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App;