import React, { useState } from "react";
import Modal from "react-modal";
import { createEmployee } from "../services/employeeService";

Modal.setAppElement("#root");

const AddEmployee = ({ isOpen, onClose, onAdded }) => {
  const [formData, setFormData] = useState({ name: "", email: "", department: "", dateOfJoining: "" });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createEmployee(formData);
    setFormData({ name: "", email: "", department: "", dateOfJoining: "" });
    onAdded();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onRequestClose={onClose} style={{ content: { width: "400px", margin: "auto" } }}>
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="department" placeholder="Department" value={formData.department} onChange={handleChange} required />
        <input type="date" name="dateOfJoining" value={formData.dateOfJoining} onChange={handleChange} required />
        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit">Add</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
};

export default AddEmployee;
