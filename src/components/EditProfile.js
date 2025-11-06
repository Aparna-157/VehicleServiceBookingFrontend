import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getProfile, updateProfile } from '../services/userService';

function EditProfile() {
  const [profile, setProfile] = useState({ name: '', email: '', phone: '', address: '' });
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await getProfile();
        setProfile(response.data);
      } catch {
        alert('Failed to load profile');
      }
    }
    fetchProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(profile);
      alert('Profile updated successfully');
      navigate('/dashboard');
    } catch {
      alert('Failed to update profile');
    }
  };

  return (
    <div className="container mt-4">
      <h3>Edit Profile</h3>
      <form onSubmit={handleUpdate}>
        <input name="name" value={profile.name} onChange={handleChange} placeholder="Name" required />
        <input name="email" value={profile.email} onChange={handleChange} placeholder="Email" required />
        <input name="phone" value={profile.phone} onChange={handleChange} placeholder="Phone" required />
        <input name="address" value={profile.address} onChange={handleChange} placeholder="Address" required />
        <button type="submit" className="btn btn-primary mt-3">Update Profile</button>
      </form>
    </div>
  );
}

export default EditProfile;