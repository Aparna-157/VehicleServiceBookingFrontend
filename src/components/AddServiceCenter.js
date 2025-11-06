
// src/components/AddServiceCenter.js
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
      alert('Service center added');
      navigate('/service-centers');
    } catch {
      alert('Failed to add service center');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Service Center</h3>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="location" placeholder="Location" onChange={handleChange} required />
      <input name="contact" placeholder="Contact" onChange={handleChange} required />
      <button type="submit">Add</button>
    </form>
  );
}
export default AddServiceCenter;