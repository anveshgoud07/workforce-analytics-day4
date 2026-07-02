import { useMemo } from "react";

const useCharts = (employees = []) => {

  return useMemo(() => {

    const workforceGrowth = [
      { month: "Jan", employees: 120 },
      { month: "Feb", employees: 145 },
      { month: "Mar", employees: 170 },
      { month: "Apr", employees: 200 },
      { month: "May", employees: 225 },
      { month: "Jun", employees: employees.length || 250 },
    ];

    const skillAnalytics = [
      { skill: "React", count: 45 },
      { skill: "Java", count: 35 },
      { skill: "Python", count: 50 },
      { skill: "SQL", count: 42 },
      { skill: "AWS", count: 28 },
      { skill: "Azure", count: 22 },
    ];

    const departmentDistribution = [
      { name: "IT", value: 35 },
      { name: "HR", value: 15 },
      { name: "Finance", value: 20 },
      { name: "Sales", value: 18 },
      { name: "Marketing", value: 12 },
    ];

    const recruitmentAnalytics = [
      { month: "Jan", hired: 8 },
      { month: "Feb", hired: 10 },
      { month: "Mar", hired: 15 },
      { month: "Apr", hired: 12 },
      { month: "May", hired: 20 },
      { month: "Jun", hired: 25 },
    ];

    const employeeStatus = [
      {
        name: "Active",
        value: employees.filter(emp => emp.id % 2 === 0).length,
      },
      {
        name: "Inactive",
        value: employees.filter(emp => emp.id % 2 !== 0).length,
      },
    ];

    return {
      workforceGrowth,
      skillAnalytics,
      departmentDistribution,
      recruitmentAnalytics,
      employeeStatus,
    };

  }, [employees]);

};

export default useCharts;