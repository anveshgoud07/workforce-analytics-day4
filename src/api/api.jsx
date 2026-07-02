import axios from "axios";

// Create Axios Instance
const api = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Get Employees
export const getEmployees = async () => {
  const response = await api.get("/users");
  return response.data.users;
};

// Get Single Employee
export const getEmployeeById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

export default api;