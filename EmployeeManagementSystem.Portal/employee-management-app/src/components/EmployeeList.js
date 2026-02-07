import React, { useState, useEffect } from "react";
import { getEmployees } from "../services/employeeService";
import AddEmployee from "./AddEmployee";
import EditEmployee from "./EditEmployee";
import DeleteEmployee from "./DeleteEmployee";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const fetchEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleEditClick = (emp) => { setSelectedEmployee(emp); setEditOpen(true); };

  return (
    <div>
        <nav style={{ backgroundColor: "#1976d2", padding: "10px", color: "white", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h1 style={{ margin: 0 }}>Employee Management System</h1>
          <div>
            <button style={{ padding: "5px 10px", marginRight: "10px" }} onClick={() => setAddOpen(true)}>Add Employee</button>
          </div>
        </nav>

      <table border="1" cellPadding="5" style={{ width: "100%", marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Department</th><th>DateOfJoining</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.employeeId}>
              <td>{emp.employeeId}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.dateOfJoining}</td>
              <td>
                <button onClick={() => handleEditClick(emp)}>Edit</button>{" "}
                <DeleteEmployee employeeId={emp.employeeId} onDeleted={fetchEmployees} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <AddEmployee isOpen={addOpen} onClose={() => setAddOpen(false)} onAdded={fetchEmployees} />
      <EditEmployee isOpen={editOpen} onClose={() => setEditOpen(false)} employee={selectedEmployee} onUpdated={fetchEmployees} />
    </div>
  );
};

export default EmployeeList;
