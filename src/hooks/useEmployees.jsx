import { useQuery } from "@tanstack/react-query";
import { getEmployees } from "../api/api";

const useEmployees = () => {
  return useQuery({
    queryKey: ["employees"],
    queryFn: getEmployees,

    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,

    refetchOnWindowFocus: false,
    retry: 2,
  });
};

export default useEmployees;