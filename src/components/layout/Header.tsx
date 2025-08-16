import React, { FC } from "react";
import { FaUser, FaSignInAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Header: FC = () => {
  const navigate = useNavigate();

  return (
    <header className="bg-white shadow fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold text-primary-600">
              EventHub
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="/" className="text-gray-700 hover:text-primary-600">
              Home
            </a>
            <a href="/events" className="text-gray-700 hover:text-primary-600">
              Events
            </a>
            <a href="/about" className="text-gray-700 hover:text-primary-600">
              About
            </a>
            <a href="/contact" className="text-gray-700 hover:text-primary-600">
              Contact
            </a>
          </nav>

          {/* Right side buttons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/login")}
              className="flex items-center px-4 py-2 text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
            >
              <FaSignInAlt className="mr-2" />
              Login
            </button>
            <button className="flex items-center text-gray-700 hover:text-primary-600 transition-colors">
              <FaUser className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
