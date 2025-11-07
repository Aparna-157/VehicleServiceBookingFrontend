import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addServiceCenter } from '../services/serviceCenterService';

function AddServiceCenter() {
  const [formData, setFormData] = useState({ name: '', location: '', contact: '' });
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await addServiceCenter(formData);
      alert('✅ Service center added successfully!');
      navigate('/service-centers');
    } catch {
      alert('❌ Failed to add service center. Please try again.');
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Add New Service Center</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">Center Name</label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                placeholder="Enter service center name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="location" className="form-label">Location</label>
              <input
                type="text"
                className="form-control"
                id="location"
                name="location"
                placeholder="Enter location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="contact" className="form-label">Contact Number</label>
              <input
                type="text"
                className="form-control"
                id="contact"
                name="contact"
                placeholder="Enter contact number"
                value={formData.contact}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="btn btn-success w-100">Add Service Center</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddServiceCenter;
