
// src/components/AddServiceType.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addServiceType } from '../services/serviceCenterService';

function AddServiceType() {
  const [formData, setFormData] = useState({ description: '', price: '' });
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await addServiceType(formData);
      alert('Service type added');
      navigate('/service-types');
    } catch {
      alert('Failed to add service type');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Service Type</h3>
      <input name="description" placeholder="Description" onChange={handleChange} required />
      <input name="price" type="number" placeholder="Price" onChange={handleChange} required />
      <button type="submit">Add</button>
    </form>
  );
}
export default AddServiceType;