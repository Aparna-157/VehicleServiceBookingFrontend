import React, { useState } from 'react';
import invoiceApi from '../services/invoiceApi';

const CreateInvoice = () => {
  const [bookingId, setBookingId] = useState('');
  const [paymentStatus, setPaymentStatus] = useState('Pending');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await invoiceApi.post('/Invoice', {
        bookingId,
        paymentStatus
      });
      alert(`Invoice created successfully! Invoice ID: ${response.data.invoiceId}`);
    } catch (error) {
      console.error(error);
      alert('Failed to create invoice.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="number"
        placeholder="Booking ID"
        value={bookingId}
        onChange={(e) => setBookingId(e.target.value)}
        required
      />
      <select value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)}>
        <option value="Pending">Pending</option>
        <option value="Paid">Paid</option>
      </select>
      <button type="submit">Generate Invoice</button>
    </form>
  );
};

export default CreateInvoice;