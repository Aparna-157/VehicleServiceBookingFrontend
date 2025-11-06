import React, { useEffect, useState } from 'react';
import bookingApi from '../services/bookingApi';

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await bookingApi.get('/booking/admin');
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      await bookingApi.put(`/booking/${id}/status`, status, {
        headers: { 'Content-Type': 'application/json' }
      });
      alert('Status updated!');
      fetchBookings();
    } catch (err) {
      console.error(err);
      alert('Failed to update status');
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center fw-bold">📋 All Bookings</h2>
      {bookings.length > 0 ? (
        <div className="table-responsive shadow-sm rounded">
          <table className="table table-bordered table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>Booking ID</th>
                <th>User</th>
                <th>Vehicle</th>
                <th>Service Center</th>
                <th>Service Type</th>
                <th>Date</th>
                <th>Time Slot</th>
                <th>Status</th>
                <th>Update Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map(b => (
                <tr key={b.bookingId}>
                  <td className="fw-semibold">{b.bookingId}</td>
                  <td>{b.userName}</td>
                  <td>{b.vehicleModel}</td>
                  <td>{b.serviceCenterName}</td>
                  <td>{b.serviceTypeName}</td>
                  <td>{new Date(b.date).toLocaleDateString()}</td>
                  <td>{b.timeSlot}</td>
                  <td className={
                    b.status === 'Accepted' ? 'text-success fw-semibold' :
                    b.status === 'Rejected' ? 'text-danger fw-semibold' :
                    'text-warning fw-semibold'
                  }>
                    {b.status}
                  </td>
                  <td>
                    <select
                      className="form-select"
                      value={b.status}
                      onChange={e => updateStatus(b.bookingId, e.target.value)}
                    >
                      <option value="Pending">Pending</option>
                      <option value="Accepted">Accepted</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-muted text-center">No bookings found.</p>
      )}
    </div>
  );
};

export default AdminBookings;
