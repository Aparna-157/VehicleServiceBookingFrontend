import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import invoiceApi from '../services/invoiceApi';

const ViewInvoice = () => {
  const { id } = useParams();
  const [invoice, setInvoice] = useState(null);

  useEffect(() => {
    invoiceApi.get(`/Invoice/${id}`)
      .then(res => setInvoice(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!invoice) return <p>Loading...</p>;

  return (
    <div>
      <h2>Invoice Details</h2>
      <p><strong>User:</strong> {invoice.userName} ({invoice.email})</p>
      <p><strong>Vehicle:</strong> {invoice.vehicleName} ({invoice.vehicleNumber})</p>
      <p><strong>Service Center:</strong> {invoice.serviceCenterName}</p>
      <p><strong>Service Type:</strong> {invoice.serviceType}</p>
      <p><strong>Date:</strong> {new Date(invoice.date).toLocaleDateString()}</p>
      <p><strong>Time Slot:</strong> {invoice.timeSlot}</p>
      <p><strong>Total Amount:</strong> ₹{invoice.totalAmount}</p>
      <p><strong>Payment Status:</strong> {invoice.paymentStatus}</p>
    </div>
  );
};

export default ViewInvoice;