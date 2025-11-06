// components/AddVehicle.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addVehicle } from '../services/vehicleService';
import '../styling/AddVehicle.css';

function AddVehicle() {
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    year: '',
    registrationNumber: '',
    userId: localStorage.getItem('userId')
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addVehicle(formData);
      alert('Vehicle added successfully');
      navigate('/vehicles');
    } catch (error) {
      alert('Failed to add vehicle');
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h3>Add New Vehicle</h3>
        <input name="make" placeholder="Make" onChange={handleChange} required />
        <input name="model" placeholder="Model" onChange={handleChange} required />
        <input name="year" type="number" placeholder="Year" onChange={handleChange} required />
        <input name="registrationNumber" placeholder="Registration Number" onChange={handleChange} required />
        <button type="submit">Add Vehicle</button>
      </form>
    </div>
  );
}

export default AddVehicle;