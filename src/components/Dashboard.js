import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { getVehiclesByUser } from '../services/vehicleService';

function UserDashboard() {
  const [user, setUser] = useState(null);
  const [vehicles, setVehicles] = useState([]);

  const userId = localStorage.getItem('userId');

  useEffect(() => {
    // Fetch user profile
    api.get('/User/me', {
      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
    })
      .then(response => setUser(response.data))
      .catch(() => alert('Unauthorized'));

    // Fetch user's vehicles
    if (userId) {
      getVehiclesByUser(userId)
        .then(res => setVehicles(res.data))
        .catch(() => alert('Failed to fetch vehicles'));
    }
  }, [userId]);

  return (
    <div className="container mt-5">
      <h2 className="mb-4 text-center fw-bold">👤 User Dashboard</h2>

      {/* User Info */}
      {user ? (
        <div className="card p-4 shadow-sm mb-4">
          <h4 className="mb-3">User Information</h4>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Phone:</strong> {user.phone}</p>
        </div>
      ) : (
        <p className="text-muted">Loading user info...</p>
      )}

      {/* My Vehicles */}
      <section className="mt-4">
        <h4 className="mb-3">🚗 My Vehicles</h4>
        {vehicles.length > 0 ? (
          <div className="table-responsive shadow-sm rounded">
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-light">
                <tr>
                  <th>Make</th>
                  <th>Model</th>
                  <th>Registration Number</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.map(v => (
                  <tr key={v.vehicleId}>
                    <td>{v.make}</td>
                    <td>{v.model}</td>
                    <td>{v.registrationNumber}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-muted">No vehicles found.</p>
        )}
      </section>
    </div>
  );
}

export default UserDashboard;
