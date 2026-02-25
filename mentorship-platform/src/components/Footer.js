import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 font-bold text-lg mb-4">
              <span className="text-2xl">🎓</span>
              <span>MentorHub</span>
            </div>
            <p className="text-gray-400">
              Connect with experienced mentors and accelerate your professional growth.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/mentors" className="hover:text-white transition">
                  Find Mentors
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white transition">
                  Login
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition">
                  Register
                </Link>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-bold mb-4">Features</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button className="hover:text-white transition cursor-pointer bg-none border-none p-0 text-left">
                  Mentor Matching
                </button>
              </li>
              <li>
                <button className="hover:text-white transition cursor-pointer bg-none border-none p-0 text-left">
                  Session Scheduling
                </button>
              </li>
              <li>
                <button className="hover:text-white transition cursor-pointer bg-none border-none p-0 text-left">
                  Progress Tracking
                </button>
              </li>
              <li>
                <button className="hover:text-white transition cursor-pointer bg-none border-none p-0 text-left">
                  Admin Dashboard
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="mailto:support@mentorhub.com" className="hover:text-white transition">
                  support@mentorhub.com
                </a>
              </li>
              <li>
                <a href="tel:+1234567890" className="hover:text-white transition">
                  +1 (234) 567-8900
                </a>
              </li>
              <li>
                <p>123 Tech Street</p>
              </li>
              <li>
                <p>San Francisco, CA 94105</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2026 MentorHub. All rights reserved.
          </p>
          <div className="flex space-x-6 text-gray-400 mt-4 md:mt-0">
            <button className="hover:text-white transition cursor-pointer bg-none border-none p-0">
              Privacy Policy
            </button>
            <button className="hover:text-white transition cursor-pointer bg-none border-none p-0">
              Terms of Service
            </button>
            <button className="hover:text-white transition cursor-pointer bg-none border-none p-0">
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
