import "./DepartmentFilter.css";

const DepartmentFilter = ({
  departments,
  department,
  setDepartment,
}) => {
  return (
    <div className="department-filter">

      <select
        value={department}
        onChange={(event) => setDepartment(event.target.value)}
        className="department-select"
      >

        <option value="All">
          All Departments
        </option>

        {departments.map((dept, index) => (
          <option
            key={index}
            value={dept}
          >
            {dept}
          </option>
        ))}

      </select>

    </div>
  );
};

export default DepartmentFilter;