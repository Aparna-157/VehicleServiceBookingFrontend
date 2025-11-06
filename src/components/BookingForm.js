import React, { useEffect, useState } from 'react';
import bookingApi from '../services/bookingApi';
import { getVehiclesByUser } from '../services/vehicleService';
import { getAllServiceCenters, getAllServiceTypes } from '../services/serviceCenterService';
import '../styling/BookingForm.css';
const BookingForm = () => {
  const [formData, setFormData] = useState({
    vehicleId: '',
    serviceCenterId: '',
    serviceTypeId: '',
    date: '',
    timeSlot: ''
  });

  const [vehicles, setVehicles] = useState([]);
  const [serviceCenters, setServiceCenters] = useState([]);
  const [serviceTypes, setServiceTypes] = useState([]);

  // Fetch user's vehicles
  useEffect(() => {
    const userId = localStorage.getItem('userId'); // Ensure userId is stored after login
    if (userId) {
      getVehiclesByUser(userId)
        .then(res => setVehicles(res.data))
        .catch(err => console.error('Error fetching vehicles:', err));
   
      }
  }, []);

  // Fetch all service centers
  useEffect(() => {
    getAllServiceCenters()
      .then(res => setServiceCenters(res.data))
      .catch(err => console.error('Error fetching service centers:', err));
  }, []);

  // Fetch all service types
  useEffect(() => {
    getAllServiceTypes()
      .then(res => setServiceTypes(res.data))
      .catch(err => console.error('Error fetching service types:', err));
  }, []);

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await bookingApi.post('/booking', formData);
      alert('Booking created successfully!');
    } catch (error) {
      console.error(error);
      alert('Booking failed.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Book a Service</h3>
      {/* Vehicle Dropdown */}
      <select name="vehicleId" value={formData.vehicleId} onChange={handleChange} required>
        <option value="">Select Vehicle</option>
        {vehicles.map(v => (
          <option key={v.vehicleId} value={v.vehicleId}>
            {v.make} {v.model}
          </option>
        ))}
      </select>

      {/* Service Center Dropdown */}
      <select name="serviceCenterId" value={formData.serviceCenterId} onChange={handleChange} required>
        <option value="">Select Service Center</option>
        {serviceCenters.map(sc => (
          <option key={sc.serviceCenterId} value={sc.serviceCenterId}>
            {sc.name}
          </option>
        ))}
      </select>

      {/* Service Type Dropdown */}
      <select name="serviceTypeId" value={formData.serviceTypeId} onChange={handleChange} required>
        <option value="">Select Service Type</option>
        {serviceTypes.map(st => (
          <option key={st.serviceTypeId} value={st.serviceTypeId}>
            {st.description}
          </option>
        ))}
      </select>

      <input type="date" name="date" value={formData.date} onChange={handleChange} required />
      {/* <input type="text" name="timeSlot" placeholder="Time Slot" value={formData.timeSlot} onChange={handleChange} required /> */}
      <input
  type="time"
  name="timeSlot"
  value={formData.timeSlot}
  onChange={handleChange}
  required
/>

      <button type="submit">Book Service</button>
    </form>
  );
};

export default BookingForm;