import { useMemo } from "react";
import useEmployees from "./useEmployees";

const useKPI = () => {
  const {
    data: employees = [],
    isLoading,
    isError,
  } = useEmployees();

  const kpi = useMemo(() => {

    const totalEmployees = employees.length;

    const activeEmployees = employees.filter(
      (employee) => employee.id % 2 === 0
    ).length;

    const inactiveEmployees = totalEmployees - activeEmployees;

    const totalDepartments = new Set(
      employees.map(
        (employee) => employee.company.department
      )
    ).size;

    const maleEmployees = employees.filter(
      (employee) => employee.gender === "male"
    ).length;

    const femaleEmployees = employees.filter(
      (employee) => employee.gender === "female"
    ).length;

    const averageAge =
      totalEmployees > 0
        ? Math.round(
            employees.reduce(
              (sum, employee) => sum + employee.age,
              0
            ) / totalEmployees
          )
        : 0;

    // Demo KPI values
    const averageSalary = 65000;

    const attritionRate = "8%";

    const skillCoverage = "92%";

    return {
      totalEmployees,
      activeEmployees,
      inactiveEmployees,
      totalDepartments,
      maleEmployees,
      femaleEmployees,
      averageAge,
      averageSalary,
      attritionRate,
      skillCoverage,
    };

  }, [employees]);

  return {
    ...kpi,
    isLoading,
    isError,
  };
};

export default useKPI;