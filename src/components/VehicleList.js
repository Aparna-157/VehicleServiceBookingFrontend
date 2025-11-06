// export default VehicleList;
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getVehiclesByUser, getAllVehicles, deleteVehicle } from '../services/vehicleService';
import { getAllUsers } from '../services/userService';

function VehicleList() {
  const [vehicles, setVehicles] = useState([]);
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();
  const role = localStorage.getItem('role');
  const userId = localStorage.getItem('userId');

  useEffect(() => {
    async function fetchData() {
      try {
        if (role === 'Admin') {
          const [vehicleRes, userRes] = await Promise.all([getAllVehicles(), getAllUsers()]);
          setVehicles(vehicleRes.data);
          setUsers(userRes.data);
        } else {
          const vehicleRes = await getVehiclesByUser(userId);
          setVehicles(vehicleRes.data);
        }
      } catch (error) {
        alert('Failed to fetch data');
      }
    }
    fetchData();
  }, [role, userId]);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this vehicle?')) {
      try {
        await deleteVehicle(id);
        setVehicles(vehicles.filter(v => v.vehicleId !== id));
      } catch {
        alert('Failed to delete vehicle');
      }
    }
  };

  const getUserDetails = (id) => {
    const user = users.find(u => u.userId === id);
    return user ? `${user.name} (${user.email})` : 'Unknown';
  };

  return (
    <div className="container mt-4">
      <h3>{role === 'Admin' ? 'All Vehicles (Admin View)' : 'My Vehicles'}</h3>
      {vehicles.length === 0 ? (
        <p>No vehicles found.</p>
      ) : (
        <table className="table table-bordered">
          <thead>
            <tr>
              {role === 'Admin' && <th>User Details</th>}
              <th>Make</th><th>Model</th><th>Year</th><th>Reg. No</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map(vehicle => (
              <tr key={vehicle.vehicleId}>
                {role === 'Admin' && <td>{getUserDetails(vehicle.userId)}</td>}
                <td>{vehicle.make}</td>
                <td>{vehicle.model}</td>
                <td>{vehicle.year}</td>
                <td>{vehicle.registrationNumber}</td>
                <td>
                  <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => navigate(`/edit-vehicle/${vehicle.vehicleId}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleDelete(vehicle.vehicleId)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default VehicleList;