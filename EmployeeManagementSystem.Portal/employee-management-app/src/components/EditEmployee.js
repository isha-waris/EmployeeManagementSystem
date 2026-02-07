import React, { useState, useEffect } from "react";
import Modal from "react-modal";
import { updateEmployee } from "../services/employeeService";

const EditEmployee = ({ isOpen, onClose, employee, onUpdated }) => {
  const [formData, setFormData] = useState(employee || {});

  useEffect(() => { setFormData(employee || {}); }, [employee]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateEmployee(employee.employeeId, formData);
    onUpdated();
    onClose();
  };

  if (!employee) return null;

  return (
    <Modal isOpen={isOpen} onRequestClose={onClose} style={{ content: { width: "400px", margin: "auto" } }}>
      <h2>Edit Employee</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input name="department" placeholder="Department" value={formData.department} onChange={handleChange} required />
        <input type="date" name="dateOfJoining" value={formData.dateOfJoining} onChange={handleChange} required />
        <div style={{ display: "flex", gap: "10px" }}>
          <button type="submit">Update</button>
          <button type="button" onClick={onClose}>Cancel</button>
        </div>
      </form>
    </Modal>
  );
};

export default EditEmployee;
