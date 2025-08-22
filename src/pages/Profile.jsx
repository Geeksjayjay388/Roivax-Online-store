// src/pages/Profile.jsx
import React from 'react';
import { FaUserCircle } from 'react-icons/fa';

const Profile = () => {
  // You can replace this with dynamic user data later
  const user = {
    name: 'Jacob Sihul',
    email: 'jacob@example.com',
    location: 'Nakuru, Kenya',
    role: 'Full-Stack Developer',
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md text-center">
        <FaUserCircle className="text-6xl text-cyan-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{user.name}</h2>
        <p className="text-gray-600 mb-1">{user.email}</p>
        <p className="text-gray-600 mb-1">{user.location}</p>
        <p className="text-sm text-gray-500 italic">{user.role}</p>

        <div className="mt-6 flex justify-center space-x-4">
          <button className="px-4 py-2 bg-cyan-600 text-white rounded hover:bg-cyan-700 transition">
            Edit Profile
          </button>
          <button className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition">
            Log Out
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
console.log("Profile component loaded");