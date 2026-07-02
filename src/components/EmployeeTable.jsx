import { useMemo } from "react";
import "./EmployeeTable.css";

const EmployeeTable = ({
  employees,
  search,
  department,
  status,
  currentPage,
  employeesPerPage,
  isLoading,
  isError,
}) => {

  // Filter Employees
  const filteredEmployees = useMemo(() => {

    return employees.filter((employee) => {

      const fullName =
        `${employee.firstName} ${employee.lastName}`.toLowerCase();

      const searchText = search.toLowerCase();

      const searchMatch =
        fullName.includes(searchText) ||
        employee.email.toLowerCase().includes(searchText) ||
        employee.phone.includes(search) ||
        employee.company.department.toLowerCase().includes(searchText) ||
        employee.company.name.toLowerCase().includes(searchText);

      const departmentMatch =
        department === "All" ||
        employee.company.department === department;

      const employeeStatus =
        employee.id % 2 === 0 ? "Active" : "Inactive";

      const statusMatch =
        status === "All" ||
        employeeStatus === status;

      return (
        searchMatch &&
        departmentMatch &&
        statusMatch
      );

    });

  }, [employees, search, department, status]);

  // Pagination
  const lastEmployee = currentPage * employeesPerPage;
  const firstEmployee = lastEmployee - employeesPerPage;

  const currentEmployees =
    filteredEmployees.slice(firstEmployee, lastEmployee);

  if (isLoading) {
    return <h2 className="loading">Loading Employees...</h2>;
  }

  if (isError) {
    return <h2 className="error">Failed to Load Data</h2>;
  }

  return (

    <div className="table-container">

      <table>

        <thead>

          <tr>

            <th>Photo</th>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Company</th>
            <th>Country</th>
            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {currentEmployees.length > 0 ? (

            currentEmployees.map((employee) => (

              <tr key={employee.id}>

                <td>

                  <img
                    src={employee.image}
                    alt={employee.firstName}
                    className="profile-image"
                  />

                </td>

                <td>{employee.id}</td>

                <td>

                  {employee.firstName} {employee.lastName}

                </td>

                <td>{employee.age}</td>

                <td>

                  <span
                    className={
                      employee.gender === "male"
                        ? "male"
                        : "female"
                    }
                  >

                    {employee.gender}

                  </span>

                </td>

                <td>{employee.email}</td>

                <td>{employee.phone}</td>

                <td>{employee.company.department}</td>

                <td>{employee.company.name}</td>

                <td>{employee.address.country}</td>

                <td>

                  <span
                    className={
                      employee.id % 2 === 0
                        ? "active"
                        : "inactive"
                    }
                  >

                    {employee.id % 2 === 0
                      ? "Active"
                      : "Inactive"}

                  </span>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td colSpan="11">

                No Employees Found

              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>

  );

};

export default EmployeeTable;