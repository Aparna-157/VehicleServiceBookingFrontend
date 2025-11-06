
// src/components/AddMechanic.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { addMechanic } from '../services/serviceCenterService';

function AddMechanic() {
  const [formData, setFormData] = useState({ name: '', expertise: '', serviceCenterId: '' });
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await addMechanic(formData);
      alert('Mechanic added');
      navigate('/mechanics');
    } catch {
      alert('Failed to add mechanic');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Mechanic</h3>
      <input name="name" placeholder="Name" onChange={handleChange} required />
      <input name="expertise" placeholder="Expertise" onChange={handleChange} required />
      <input name="serviceCenterId" placeholder="Service Center ID" onChange={handleChange} required />
      <button type="submit">Add</button>
    </form>
  );
}
export default AddMechanic;