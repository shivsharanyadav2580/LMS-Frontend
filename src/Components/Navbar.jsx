import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-green-600 hover:text-green-700"
        >
          Geeks Kart
        </Link>

        {/* Menu */}
        <div className="flex gap-6">
          <Link
            to="/"
            className="text-gray-700 font-medium hover:text-green-600 transition"
          >
            Home
          </Link>

          <Link
            to="/cart"
            className="relative text-gray-700 font-medium hover:text-green-600 transition"
          >
            Cart
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
