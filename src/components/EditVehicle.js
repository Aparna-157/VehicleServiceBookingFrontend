import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import vehicleApi from '../services/vehicleApi'; // ✅ Use direct API instance
import { updateVehicle } from '../services/vehicleService';

function EditVehicle() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState(null);

  useEffect(() => {
    async function fetchVehicle() {
      try {
        const response = await vehicleApi.get(`/Vehicle/${id}`); // ✅ Works for Admin & User
        setVehicle(response.data);
      } catch (error) {
        alert('Vehicle not found or access denied');
        navigate('/vehicles');
      }
    }
    fetchVehicle();
  }, [id, navigate]);

  const handleChange = (e) => {
    setVehicle({ ...vehicle, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateVehicle(id, vehicle);
      alert('Vehicle updated successfully');
      navigate('/vehicles');
    } catch {
      alert('Failed to update vehicle');
    }
  };

  if (!vehicle) return <p>Loading...</p>;

  return (
    <div>
      <h3>Edit Vehicle</h3>
      <form onSubmit={handleUpdate}>
        <input name="make" value={vehicle.make} onChange={handleChange} required />
        <input name="model" value={vehicle.model} onChange={handleChange} required />
        <input name="year" type="number" value={vehicle.year} onChange={handleChange} required />
        <input name="registrationNumber" value={vehicle.registrationNumber} onChange={handleChange} required />
        <button type="submit">Update Vehicle</button>
      </form>
    </div>
  );
}

export default EditVehicle;