import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import AdminDashboard from './components/AdminDashboard';
import VehicleList from './components/VehicleList';
import AddVehicle from './components/AddVehicle';
import EditVehicle from './components/EditVehicle';
import EditProfile from './components/EditProfile';
import ServiceCenterList from './components/ServiceCenterList';
import AddServiceCenter from './components/AddServiceCenter';
import MechanicList from './components/MechanicList';
import AddMechanic from './components/AddMechanic';
import ServiceTypeList from './components/ServiceTypeList';
import AddServiceType from './components/AddServiceType';
import AssignServiceType from './components/AssignServiceType';
import BookingForm from './components/BookingForm';
import UserBookings from './components/UserBookings';
import AdminBookings from './components/AdminBookings';
import AdminInvoices from './components/AdminInvoices';
import ViewInvoice from './components/ViewInvoice';
import CreateInvoice from './components/CreateInvoice';
import MyInvoices from './components/MyInvoices';
import UpdateInvoice from './components/UpdateInvoice';

// ✅ Utility to check token expiry
function isTokenExpired(token) {
  if (!token) return true;
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    const expiry = payload.exp * 1000;
    return Date.now() > expiry;
  } catch {
    return true;
  }
}

function AppWrapper() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem('token'));
  const role = localStorage.getItem('role');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token && isTokenExpired(token)) {
      localStorage.clear();
      setIsAuthenticated(false);
      alert('Session expired. Please log in again.');
      navigate('/login');
    }
  }, [navigate]);

  return (
    <>
      <Navbar
        isAuthenticated={isAuthenticated}
        onLogout={() => {
          localStorage.clear();
          setIsAuthenticated(false);
          navigate('/login');
        }}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={() => setIsAuthenticated(true)} />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={isAuthenticated && role === 'User' ? <Dashboard /> : <Navigate to="/" />}
        />
        <Route path="/edit-profile" element={<EditProfile />} />
        <Route
          path="/admin-dashboard"
          element={isAuthenticated && role === 'Admin' ? <AdminDashboard /> : <Navigate to="/" />}
        />
     
 
  <Route path="/vehicles" element={<VehicleList />} />
<Route path="/add-vehicle" element={<AddVehicle />} />
<Route path="/edit-vehicle/:id" element={<EditVehicle />} />

 <Route path="/service-centers" element={<ServiceCenterList />} />
<Route path="/mechanics" element={<MechanicList />} />
<Route path="/service-types" element={<ServiceTypeList />} />

<Route
  path="/admin/create-invoice"
  element={isAuthenticated && role === 'Admin' ? <CreateInvoice /> : <Navigate to="/" />}
/>
<Route
  path="/admin/update-invoice"
  element={isAuthenticated && role === 'Admin' ? <UpdateInvoice /> : <Navigate to="/" />}
/>
{/* <Route path="/add-service-center" element={<ProtectedRoute element={<AddServiceCenter />} allowedRoles={['Admin']} />} />
<Route path="/add-mechanic" element={<ProtectedRoute element={<AddMechanic />} allowedRoles={['Admin']} />} />
<Route path="/add-service-type" element={<ProtectedRoute element={<AddServiceType />} allowedRoles={['Admin']} />} />
<Route path="/assign-service-type" element={<ProtectedRoute element={<AssignServiceType />} allowedRoles={['Admin']} />} /> */}

<Route
  path="/add-service-center"
  element={localStorage.getItem('role') === 'Admin' ? <AddServiceCenter /> : <Navigate to="/" />}
/>
<Route
  path="/add-mechanic"
  element={localStorage.getItem('role') === 'Admin' ? <AddMechanic /> : <Navigate to="/" />}
/>
<Route
  path="/add-service-type"
  element={localStorage.getItem('role') === 'Admin' ? <AddServiceType /> : <Navigate to="/" />}
/>
<Route
  path="/assign-service-type"
  element={localStorage.getItem('role') === 'Admin' ? <AssignServiceType /> : <Navigate to="/" />}
/>
{/* User Booking Routes */}
<Route
  path="/book-service"
  element={isAuthenticated && role === 'User' ? <BookingForm /> : <Navigate to="/" />}
/>
<Route
  path="/my-bookings"
  element={isAuthenticated && role === 'User' ? <UserBookings /> : <Navigate to="/" />}
/>

{/* Admin Booking Management */}
<Route
  path="/admin-bookings"
  element={isAuthenticated && role === 'Admin' ? <AdminBookings /> : <Navigate to="/" />}
/>
<Route path="/admin/invoices" element={<AdminInvoices />} />
<Route path="/invoice/:id" element={<ViewInvoice />} />
<Route path="/create-invoice" element={<CreateInvoice />} />
<Route path="/my-invoices" element={<MyInvoices />} />
 </Routes>

    </>
  );
}

function App() {
  return (
    <Router>
      <AppWrapper />
    </Router>
  );
}

export default App;