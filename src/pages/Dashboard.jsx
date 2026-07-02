import { useState } from "react";

import "./Dashboard.css";

import Navbar from "../components/Navbar";
import KPICards from "../components/KPICards";
import SearchBar from "../components/SearchBar";
import DepartmentFilter from "../components/DepartmentFilter";
import StatusFilter from "../components/StatusFilter";
import EmployeeTable from "../components/EmployeeTable";
import Pagination from "../components/Pagination";

import useEmployees from "../hooks/useEmployees";
import useDepartments from "../hooks/useDepartments";
import useKPI from "../hooks/useKPI";
import Charts from "../components/Charts";
import useCharts from "../hooks/useCharts";

const Dashboard = () => {

  // Search State
  const [search, setSearch] = useState("");

  // Department State
  const [department, setDepartment] = useState("All");

  // Status State
  const [status, setStatus] = useState("All");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);

  const employeesPerPage = 5;

  // Employee Data
  const {
    data: employees = [],
    isLoading,
    isError,
  } = useEmployees();

  // Department Data
  const { departments } = useDepartments();

  // KPI Data
  const kpi = useKPI();

  return (
    <div className="dashboard">

      <Navbar />

      <h1 className="dashboard-title">
        Workforce Analytics Dashboard
      </h1>

      <KPICards kpi={kpi} />

      <div className="filter-container">

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        <DepartmentFilter
          departments={departments}
          department={department}
          setDepartment={setDepartment}
        />

        <StatusFilter
          status={status}
          setStatus={setStatus}
        />

      </div>

      <EmployeeTable
        employees={employees}
        search={search}
        department={department}
        status={status}
        currentPage={currentPage}
        employeesPerPage={employeesPerPage}
        isLoading={isLoading}
        isError={isError}
      />

      <Pagination
        employees={employees}
        employeesPerPage={employeesPerPage}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />

    </div>
  );
};

export default Dashboard;