import { useMemo } from "react";
import useEmployees from "./useEmployees";

const useDepartments = () => {

  const {
    data: employees = [],
    isLoading,
    isError,
  } = useEmployees();

  const departments = useMemo(() => {

    const uniqueDepartments = [
      ...new Set(
        employees.map(
          (employee) => employee.company.department
        )
      ),
    ];

    return uniqueDepartments;

  }, [employees]);

  return {
    departments,
    isLoading,
    isError,
  };
};

export default useDepartments;