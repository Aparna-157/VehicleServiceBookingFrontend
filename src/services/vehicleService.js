import vehicleApi from './vehicleApi';

export const getVehiclesByUser = async (userId) => {
  return await vehicleApi.get(`/Vehicle/user/${userId}`);
};

export const addVehicle = async (vehicleData) => {
  return await vehicleApi.post('/Vehicle', vehicleData);
};

export const updateVehicle = async (id, vehicleData) => {
  return await vehicleApi.put(`/Vehicle/${id}`, vehicleData);
};
export const getAllVehicles = () => vehicleApi.get('/Vehicle'); // ✅ Admin endpoint

export const deleteVehicle = async (id) => {
  return await vehicleApi.delete(`/Vehicle/${id}`);
};