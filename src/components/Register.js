
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

function Register() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', address: '', passwordHash: '' });
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post('/User/register', formData);
      alert('User registered successfully');
      navigate('/login');
    } catch (error) {
      if (error.response && error.response.data.message) {
        alert(error.response.data.message);
      } else {
        alert('Registration failed');
      }
    }
  };

  return (
    <div className="container mt-5 col-md-4">
      <h2 className="mb-4">Register</h2>
      <form onSubmit={handleRegister}>
        <input name="name" placeholder="Name" className="form-control mb-3" onChange={handleChange} required />
        <input name="email" placeholder="Email" className="form-control mb-3" onChange={handleChange} required />
        <input name="phone" placeholder="Phone" className="form-control mb-3" onChange={handleChange} required />
        <input name="address" placeholder="Address" className="form-control mb-3" onChange={handleChange} />
        <input name="passwordHash" type="password" placeholder="Password" className="form-control mb-3" onChange={handleChange} required />
        <button className="btn btn-success w-100">Register</button>
      </form>
    </div>
  );
}

export default Register;