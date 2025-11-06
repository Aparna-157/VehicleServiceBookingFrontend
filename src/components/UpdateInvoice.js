import React, { useState } from 'react';
import invoiceApi from '../services/invoiceApi';

const UpdateInvoice = () => {
  const [bookingId, setBookingId] = useState('');
  const [invoice, setInvoice] = useState(null);
  const [formData, setFormData] = useState({
    paymentStatus: '',
    totalAmount: '',
    serviceTypeId: '',
    serviceTypeName: ''
  });

  const fetchInvoice = async () => {
    try {
      const res = await invoiceApi.get(`/Invoice/byBooking/${bookingId}`);
      setInvoice(res.data);
      setFormData({
        paymentStatus: res.data.paymentStatus,
        totalAmount: res.data.totalAmount,
        serviceTypeId: res.data.serviceTypeId,
        serviceTypeName: res.data.serviceTypeName || ''
      });
    } catch (err) {
      console.error(err);
      alert('Invoice not found for this booking ID.');
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        invoiceId: invoice.invoiceId,
        bookingId: invoice.bookingId,
        paymentStatus: formData.paymentStatus,
        totalAmount: parseFloat(formData.totalAmount),
        serviceTypeId: parseInt(formData.serviceTypeId),
        serviceTypeName: formData.serviceTypeName
      };

      await invoiceApi.put(`/Invoice/${invoice.invoiceId}`, payload, {
        headers: { 'Content-Type': 'application/json' }
      });

      alert('Invoice updated successfully!');
      setInvoice(null);
      setBookingId('');
    } catch (err) {
      console.error(err);
      alert('Failed to update invoice.');
    }
  };

  return (
    <div className="container mt-5">
      <h3 className="mb-4 text-center fw-bold">🛠️ Update Invoice</h3>

      <div className="mb-3">
        <input
          type="number"
          className="form-control"
          placeholder="Enter Booking ID"
          value={bookingId}
          onChange={(e) => setBookingId(e.target.value)}
        />
        <button className="btn btn-primary mt-2" onClick={fetchInvoice}>
          Fetch Invoice
        </button>
      </div>

      {invoice && (
        <form onSubmit={handleUpdate} className="mt-4 p-4 border rounded shadow-sm bg-light">
          <p><strong>Invoice ID:</strong> {invoice.invoiceId}</p>
          <p><strong>Booking ID:</strong> {invoice.bookingId}</p>

          <div className="mb-3">
            <label className="form-label">Payment Status</label>
            <select
              name="paymentStatus"
              className="form-select"
              value={formData.paymentStatus}
              onChange={handleChange}
              required
            >
              <option value="Pending">Pending</option>
              <option value="Paid">Paid</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Total Amount</label>
            <input
              type="number"
              name="totalAmount"
              className="form-control"
              value={formData.totalAmount}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Service Type ID</label>
            <input
              type="number"
              name="serviceTypeId"
              className="form-control"
              value={formData.serviceTypeId}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Service Type Name</label>
            <input
              type="text"
              name="serviceTypeName"
              className="form-control"
              value={formData.serviceTypeName}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className="btn btn-success">Update Invoice</button>
        </form>
      )}
    </div>
  );
};

export default UpdateInvoice;
