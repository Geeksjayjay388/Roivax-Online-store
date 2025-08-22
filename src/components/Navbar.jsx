// src/components/Navbar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { FaUserCircle, FaShoppingCart, FaSearch } from 'react-icons/fa';

const Navbar = ({ user = "Jacob", cartTotal = 0 }) => {
  return (
    <nav className="sticky top-0 z-50 bg-gray-950 bg-opacity-90 backdrop-blur-md text-white px-8 py-4 shadow-lg flex items-center justify-between">
      
      {/* Left: Logo + Nav Links */}
      <div className="flex items-center space-x-8">
        <Link to="" className="text-2xl font-bold text-cyan-400 hover:text-cyan-300 transition">Roivax</Link>
        
        <div className="flex items-center space-x-6 text-s font-bold">
          <Link to="" className="hover:text-cyan-400">Home</Link>
          <Link to="" className="hover:text-cyan-400">Products</Link>

          {/* Contacts Dropdown */}
          <div className="relative group">
            <button className="hover:text-cyan-400">Contacts</button>
            <div className="absolute hidden group-hover:flex flex-col bg-gray-800 mt-2 rounded shadow-lg z-10 min-w-[120px]">
              <Link to="" className="px-4 py-2 hover:bg-gray-700">Email</Link>
              <Link to="" className="px-4 py-2 hover:bg-gray-700">Phone</Link>
              <Link to="" className="px-4 py-2 hover:bg-gray-700">Support</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Center: Search Bar */}
      <div className="flex items-center bg-gray-800 rounded-md px-3 py-2 w-1/3">
        <FaSearch className="text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent w-full text-white placeholder-gray-400 focus:outline-none"
        />
      </div>

      {/* Right: Profile + Cart + Auth */}
      <div className="flex items-center space-x-6">
        {/* Profile Greeting */}
        <div className="flex items-center space-x-2">
          <FaUserCircle className="text-2xl text-cyan-400" />
          <span className="text-sm">Welcome, {user}</span>
        </div>

        {/* Cart */}
        <div className="flex items-center space-x-1">
          <FaShoppingCart className="text-xl text-green-400" />
          <span className="text-sm">{cartTotal}</span>
        </div>

        {/* Auth Buttons */}
        <Link to="/Login" className="px-3 py-1 bg-cyan-600 rounded hover:bg-cyan-700 text-sm font-bold  transition">
          Log In
        </Link>
        <Link to="/Signup" className="px-3 py-1 bg-green-600 rounded font-bold hover:bg-green-700 text-sm transition">
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
