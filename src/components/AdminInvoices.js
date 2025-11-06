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
    <div className="container mt-5">
      <h2 className="mb-4 text-center fw-bold">🧾 All Invoices</h2>
      {invoices.length > 0 ? (
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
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
                  <td className="fw-semibold">{inv.invoiceId}</td>
                  <td>{inv.userName}</td>
                  <td>{inv.email}</td>
                  <td>{inv.vehicleName} ({inv.vehicleNumber})</td>
                  <td>{inv.serviceCenterName}</td>
                  <td>{inv.serviceType}</td>
                  <td>{new Date(inv.date).toLocaleDateString()}</td>
                  <td>{inv.timeSlot}</td>
                  <td>₹{inv.totalAmount.toFixed(2)}</td>
                  <td className={
                    inv.paymentStatus === 'Paid' ? 'text-success fw-semibold' :
                    inv.paymentStatus === 'Pending' ? 'text-warning fw-semibold' :
                    'text-danger fw-semibold'
                  }>
                    {inv.paymentStatus}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-muted text-center">No invoices found.</p>
      )}
    </div>
  );
};

export default AdminInvoices;
