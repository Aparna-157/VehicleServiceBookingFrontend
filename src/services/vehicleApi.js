import axios from 'axios';

const VEHICLE_API_BASE_URL = "http://localhost:5023/api"; // Replace with Vehicle Service port

const vehicleApi = axios.create({ baseURL: VEHICLE_API_BASE_URL });

vehicleApi.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default vehicleApi;