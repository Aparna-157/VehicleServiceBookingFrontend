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
      alert('✅ Vehicle added successfully!');
      navigate('/vehicles');
    } catch (error) {
      alert('❌ Failed to add vehicle');
    }
  };

  return (
    <div className="add-vehicle-wrapper">
      <div className="add-vehicle-card">
        <div className="card-header">
          <h2>🚗 Add New Vehicle</h2>
          <p>Fill in the details below to register your vehicle</p>
        </div>
        <form onSubmit={handleSubmit} className="vehicle-form">
          <div className="form-floating">
            <input
              type="text"
              name="make"
              className="form-control"
              id="makeInput"
              placeholder="Make"
              value={formData.make}
              onChange={handleChange}
              required
            />
            <label htmlFor="makeInput">Make</label>
          </div>
          <div className="form-floating">
            <input
              type="text"
              name="model"
              className="form-control"
              id="modelInput"
              placeholder="Model"
              value={formData.model}
              onChange={handleChange}
              required
            />
            <label htmlFor="modelInput">Model</label>
          </div>
          <div className="form-floating">
            <input
              type="number"
              name="year"
              className="form-control"
              id="yearInput"
              placeholder="Year"
              value={formData.year}
              onChange={handleChange}
              required
            />
            <label htmlFor="yearInput">Year</label>
          </div>
          <div className="form-floating">
            <input
              type="text"
              name="registrationNumber"
              className="form-control"
              id="regInput"
              placeholder="Registration Number"
              value={formData.registrationNumber}
              onChange={handleChange}
              required
            />
            <label htmlFor="regInput">Registration Number</label>
          </div>
          <button type="submit" className="btn-submit">
            ➕ Add Vehicle
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddVehicle;
