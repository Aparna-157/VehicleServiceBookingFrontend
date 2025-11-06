import React, { useEffect, useState } from 'react';
import invoiceApi from '../services/invoiceApi';

const AdminInvoices = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    fetchInvoices();
  }, []);

  const fetchInvoices = async () => {
    try {
      const res = await invoiceApi.get('/Invoice');
      setInvoices(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h2>All Invoices</h2>
      <table>
        <thead>
          <tr>
            <th>Invoice ID</th>
            <th>User</th>
            <th>Email</th>
            <th>Vehicle</th>
            <th>Service Center</th>
            <th>Service Type</th>
            <th>Date</th>
            <th>Time Slot</th>
            <th>Total Amount</th>
            <th>Payment Status</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map(inv => (
            <tr key={inv.invoiceId}>
              <td>{inv.invoiceId}</td>
              <td>{inv.userName}</td>
              <td>{inv.email}</td>
              <td>{inv.vehicleName} ({inv.vehicleNumber})</td>
              <td>{inv.serviceCenterName}</td>
              <td>{inv.serviceType}</td>
              <td>{new Date(inv.date).toLocaleDateString()}</td>
              <td>{inv.timeSlot}</td>
              <td>{inv.totalAmount}</td>
              <td>{inv.paymentStatus}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminInvoices;