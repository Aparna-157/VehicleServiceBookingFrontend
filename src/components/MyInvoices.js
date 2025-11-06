import React, { useEffect, useState } from 'react';
import invoiceApi from '../services/invoiceApi';

const UserInvoices = () => {
  const [invoices, setInvoices] = useState([]);

  useEffect(() => {
    invoiceApi.get('/Invoice/user')
      .then(res => setInvoices(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center fw-bold">🧾 My Invoices</h2>
      {invoices.length > 0 ? (
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-primary">
              <tr>
                <th>Invoice ID</th>
                <th>Service Type</th>
                <th>Base Amount</th>
                <th>GST (18%)</th>
                <th>Total (Incl. GST)</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map(inv => {
                const gst = (inv.totalAmount * 0.18).toFixed(2);
                const totalWithGst = (inv.totalAmount + parseFloat(gst)).toFixed(2);
                return (
                  <tr key={inv.invoiceId}>
                    <td className="fw-semibold">{inv.invoiceId}</td>
                    <td>{inv.serviceType}</td>
                    <td>₹{inv.totalAmount.toFixed(2)}</td>
                    <td>₹{gst}</td>
                    <td className="fw-bold text-success">₹{totalWithGst}</td>
                    <td className={inv.paymentStatus === 'Paid' ? 'text-success fw-semibold' : 'text-danger fw-semibold'}>
                      {inv.paymentStatus}
                    </td>
                    <td>{new Date(inv.createdDate).toLocaleDateString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-muted text-center">No invoices found.</p>
      )}
    </div>
  );
};

export default UserInvoices;
