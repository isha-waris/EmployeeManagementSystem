import React from "react";
import { deleteEmployee } from "../services/employeeService";

const DeleteEmployee = ({ employeeId, onDeleted }) => {
  const handleDelete = async () => {
    if (window.confirm("Are you sure to delete?")) {
      await deleteEmployee(employeeId);
      onDeleted();
    }
  };
  return <button onClick={handleDelete}>Delete</button>;
};

export default DeleteEmployee;
