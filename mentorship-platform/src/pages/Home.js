import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <div>
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              Welcome to MentorHub
            </h1>
            <p className="text-xl mb-8 text-gray-100">
              Connect with experienced mentors and accelerate your professional growth. Get personalized guidance from industry experts.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/register"
                    className="bg-success text-white px-8 py-3 rounded-lg font-bold hover:bg-green-600 transition"
                  >
                    Get Started Free
                  </Link>
                  <Link
                    to="/login"
                    className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
                  >
                    Sign In
                  </Link>
                </>
              ) : user?.role === 'mentee' ? (
                <>
                  <Link
                    to="/mentors"
                    className="bg-success text-white px-8 py-3 rounded-lg font-bold hover:bg-green-600 transition"
                  >
                    Find Mentors
                  </Link>
                  <Link
                    to="/mentee/dashboard"
                    className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
                  >
                    Go to Dashboard
                  </Link>
                </>
              ) : (
                <Link
                  to="/admin/dashboard"
                  className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
                >
                  Admin Dashboard
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose MentorHub?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-gray-50 p-8 rounded-lg text-center hover:shadow-lg transition">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold mb-3">Expert Mentors</h3>
              <p className="text-gray-600">
                Connect with experienced professionals from top companies in your field of interest.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-gray-50 p-8 rounded-lg text-center hover:shadow-lg transition">
              <div className="text-4xl mb-4">📅</div>
              <h3 className="text-xl font-bold mb-3">Easy Scheduling</h3>
              <p className="text-gray-600">
                Schedule sessions at your convenience with flexible date and time options.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-gray-50 p-8 rounded-lg text-center hover:shadow-lg transition">
              <div className="text-4xl mb-4">📊</div>
              <h3 className="text-xl font-bold mb-3">Track Progress</h3>
              <p className="text-gray-600">
                Monitor your growth with detailed progress reports and milestone tracking.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div className="text-center">
              <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h4 className="font-bold mb-2">Register</h4>
              <p className="text-gray-600 text-sm">Create your account as a mentee or mentor</p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h4 className="font-bold mb-2">Search & Match</h4>
              <p className="text-gray-600 text-sm">Find mentors matching your needs</p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h4 className="font-bold mb-2">Schedule</h4>
              <p className="text-gray-600 text-sm">Book mentoring sessions easily</p>
            </div>

            {/* Step 4 */}
            <div className="text-center">
              <div className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                4
              </div>
              <h4 className="font-bold mb-2">Grow</h4>
              <p className="text-gray-600 text-sm">Track progress and achieve goals</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-lg mb-8 text-gray-100">
            Join thousands of professionals who are advancing their careers with MentorHub
          </p>
          {!isAuthenticated && (
            <Link
              to="/register"
              className="bg-white text-primary px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition inline-block"
            >
              Register Now
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
