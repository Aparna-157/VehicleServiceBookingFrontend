import React, { useEffect, useState } from 'react';
import invoiceApi from '../services/invoiceApi';
import api from '../services/api';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import '../styling/UserInvoices.css';

const UserInvoices = () => {
  const [invoices, setInvoices] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    invoiceApi.get('/Invoice/user')
      .then(res => setInvoices(res.data))
      .catch(err => console.error('Invoice fetch error:', err));

    api.get('/User/me', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
      .then(res => setUser(res.data))
      .catch(err => console.error('User fetch error:', err));
  }, []);

  const handleDownload = async (invoiceId) => {
    const element = document.getElementById(`invoice-${invoiceId}`);
    if (!element) return;

    const canvas = await html2canvas(element);
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF();
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`Invoice-${invoiceId}.pdf`);
  };

  return (
    <div className="container mt-5">
      <div className="text-center mb-4">
        <h2>🧾 My Invoices</h2>
      </div>

      {invoices.length > 0 ? (
        <div className="row gy-4">
          {invoices.map(inv => {
            const gst = (inv.totalAmount * 0.18).toFixed(2);
            const totalWithGst = (inv.totalAmount + parseFloat(gst)).toFixed(2);
            const formattedDate = new Date(inv.createdDate).toLocaleDateString('en-IN', {
              day: 'numeric', month: 'short', year: 'numeric'
            });

            return (
              <div key={inv.invoiceId} className="col-md-6">
                <div id={`invoice-${inv.invoiceId}`} className="invoice-card hover-card border rounded p-4 bg-white position-relative">
                  {/* Top Row: Branding + Date */}
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <h5 className="fw-bold mb-0">Vehicle Service Booking</h5>
                      <small className="text-muted">Invoice Id: {inv.invoiceId}</small>
                    </div>
                    <div className="text-end text-muted">
                      <strong>Date:</strong><br />{formattedDate}
                    </div>
                  </div>

                  <hr />

                  {/* User Info */}
                  {user && (
                    <div className="mb-2">
                      <strong>Customer:</strong> {user.name}<br />
                      <strong>Phone:</strong> {user.phone}
                    </div>
                  )}

                  {/* Service Info */}
                  <div className="mb-2">
                    <strong>Service Type:</strong> {inv.serviceType}
                  </div>

                  {/* Financial Breakdown */}
                  <div className="mt-3">
                    <div className="d-flex justify-content-between">
                      <span>Base Amount</span>
                      <span>₹{inv.totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="d-flex justify-content-between">
                      <span>GST (18%)</span>
                      <span>₹{gst}</span>
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between fw-bold text-success">
                      <span>Total (Incl. GST)</span>
                      <span>₹{totalWithGst}</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="d-flex justify-content-between align-items-center mt-4">
                    <button className="btn btn-outline-primary btn-sm" onClick={() => handleDownload(inv.invoiceId)}>
                      📥 Download Invoice
                    </button>
                    <span className={`badge ${inv.paymentStatus === 'Paid' ? 'bg-success' : 'bg-danger'} px-3 py-2`}>
                      {inv.paymentStatus}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="alert alert-warning text-center mt-4">
          No invoices found. Book a service to generate your first invoice.
        </div>
      )}
    </div>
  );
};

export default UserInvoices;


// import React, { useEffect, useState } from 'react';
// import invoiceApi from '../services/invoiceApi';
// import api from '../services/api';
// import jsPDF from 'jspdf';
// import html2canvas from 'html2canvas';
// import '../styling/UserInvoices.css';

// const UserInvoices = () => {
//   const [invoices, setInvoices] = useState([]);
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     invoiceApi.get('/Invoice/user')
//       .then(res => setInvoices(res.data))
//       .catch(err => console.error('Invoice fetch error:', err));

//     api.get('/User/me', {
//       headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
//     })
//       .then(res => setUser(res.data))
//       .catch(err => console.error('User fetch error:', err));
//   }, []);

//   const handleDownload = async (invoiceId) => {
//     const element = document.getElementById(`invoice-${invoiceId}`);
//     if (!element) return;

//     const canvas = await html2canvas(element);
//     const imgData = canvas.toDataURL('image/png');
//     const pdf = new jsPDF();
//     const imgProps = pdf.getImageProperties(imgData);
//     const pdfWidth = pdf.internal.pageSize.getWidth();
//     const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

//     pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
//     pdf.save(`Invoice-${invoiceId}.pdf`);
//   };

//   return (
//     <div className="container mt-5">
//       <div className="text-center mb-4">
//         <h2 className="fw-bold text-gradient">🧾 My Invoices</h2>
//         {user && <p className="text-muted">Customer: {user.name} | Phone: {user.phone}</p>}
//       </div>

//       {invoices.length > 0 ? (
//         <div className="table-responsive">
//           <table className="table table-hover table-bordered align-middle">
//             <thead className="table-dark text-center">
//               <tr>
//                 <th>Invoice ID</th>
//                 <th>Service Type</th>
//                 <th>Date</th>
//                 <th>Base Amount</th>
//                 <th>GST (18%)</th>
//                 <th>Total</th>
//                 <th>Status</th>
//                 <th>Download</th>
//               </tr>
//             </thead>
//             <tbody>
//               {invoices.map(inv => {
//                 const gst = (inv.totalAmount * 0.18).toFixed(2);
//                 const totalWithGst = (inv.totalAmount + parseFloat(gst)).toFixed(2);
//                 const formattedDate = new Date(inv.createdDate).toLocaleDateString('en-IN', {
//                   day: 'numeric', month: 'short', year: 'numeric'
//                 });

//                 return (
//                   <tr key={inv.invoiceId} id={`invoice-${inv.invoiceId}`} className="invoice-row text-center">
//                     <td>{inv.invoiceId}</td>
//                     <td>{inv.serviceType}</td>
//                     <td>{formattedDate}</td>
//                     <td>₹{inv.totalAmount.toFixed(2)}</td>
//                     <td>₹{gst}</td>
//                     <td className="fw-bold text-success">₹{totalWithGst}</td>
//                     <td>
//                       <span className={`badge ${inv.paymentStatus === 'Paid' ? 'bg-success' : 'bg-danger'}`}>
//                         {inv.paymentStatus}
//                       </span>
//                     </td>
//                     <td>
//                       <button className="btn btn-sm btn-outline-primary" onClick={() => handleDownload(inv.invoiceId)}>
//                         📥
//                       </button>
//                     </td>
//                   </tr>
//                 );
//               })}
//             </tbody>
//           </table>
//         </div>
//       ) : (
//         <div className="alert alert-warning text-center mt-4">
//           No invoices found. Book a service to generate your first invoice.
//         </div>
//       )}
//     </div>
//   );
// };

// export default UserInvoices;
