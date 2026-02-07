/* ============================
   Create Database
============================ */
CREATE DATABASE EmployeeManagementDb;
GO

USE EmployeeManagementDb;
GO

-- Create Employees Table
CREATE TABLE Employees (
    [EmployeeId] INT IDENTITY(1,1) PRIMARY KEY,
    [Name] NVARCHAR(100) NOT NULL,
    [Email] NVARCHAR(150) NOT NULL,
    [Department] NVARCHAR(100) NOT NULL,
    [DateOfJoining] DATE NOT NULL
);
GO

  -- INSERT (Create Employee)
INSERT INTO [dbo].[Employees] ([Name], [Email], [Department], [DateOfJoining])
VALUES ('Ali Khan', 'ali.khan@example.com', 'IT', '2024-01-15');

INSERT INTO [dbo].[Employees] ([Name], [Email], [Department], [DateOfJoining])
VALUES ('Sara Ahmed', 'sara.ahmed@example.com', 'HR', '2023-08-01');
GO



-- Get All Employees
SELECT * FROM Employees;

-- Get Employee By Id
SELECT * FROM Employees WHERE EmployeeId = 1;
GO


-- UPDATE (Edit Employee)

UPDATE Employees
SET 
    Name = 'Ali Raza',
    Email = 'ali.raza@example.com',
    Department = 'Software',
    DateOfJoining = '2024-02-01'
WHERE EmployeeId = 1;
GO

-- DELETE (Remove Employee)
DELETE FROM Employees WHERE EmployeeId = 2;
GO

