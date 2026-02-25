import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';

// Mock data
const MOCK_STATS = {
  totalMentors: 24,
  totalMentees: 156,
  totalSessions: 312,
  platformRating: 4.7,
  activeSessions: 18,
  completedSessions: 294,
  totalRevenue: 15600,
  conversionRate: 68.5,
};

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats] = useState(MOCK_STATS);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <LoadingSpinner text="Loading admin dashboard..." />;
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard 🛡️</h1>
        <p className="text-gray-600">Manage platform, mentors, mentees, and sessions</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Total Mentors */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg shadow-md p-6 border-l-4 border-primary">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Total Mentors</p>
              <p className="text-4xl font-bold text-primary mt-2">{stats.totalMentors}</p>
              <p className="text-xs text-gray-600 mt-2">Active contributors</p>
            </div>
            <div className="text-4xl">👨‍🏫</div>
          </div>
        </div>

        {/* Total Mentees */}
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg shadow-md p-6 border-l-4 border-success">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Total Mentees</p>
              <p className="text-4xl font-bold text-success mt-2">{stats.totalMentees}</p>
              <p className="text-xs text-gray-600 mt-2">Seeking mentorship</p>
            </div>
            <div className="text-4xl">👨‍🎓</div>
          </div>
        </div>

        {/* Total Sessions */}
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg shadow-md p-6 border-l-4 border-purple-500">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Total Sessions</p>
              <p className="text-4xl font-bold text-purple-600 mt-2">{stats.totalSessions}</p>
              <p className="text-xs text-gray-600 mt-2">Held so far</p>
            </div>
            <div className="text-4xl">📅</div>
          </div>
        </div>

        {/* Platform Rating */}
        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 rounded-lg shadow-md p-6 border-l-4 border-warning">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Platform Rating</p>
              <p className="text-4xl font-bold text-warning mt-2">{stats.platformRating}⭐</p>
              <p className="text-xs text-gray-600 mt-2">User satisfaction</p>
            </div>
            <div className="text-4xl">🌟</div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {/* Active Sessions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="font-bold text-gray-800 mb-4">Active Sessions</h3>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-4xl font-bold text-primary">{stats.activeSessions}</p>
              <p className="text-xs text-gray-600 mt-2">Currently ongoing</p>
            </div>
            <div className="w-24 h-16 bg-gray-200 rounded-lg text-center flex items-center justify-center">
              <span className="text-2xl">📊</span>
            </div>
          </div>
        </div>

        {/* Completed Sessions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="font-bold text-gray-800 mb-4">Completed Sessions</h3>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-4xl font-bold text-success">{stats.completedSessions}</p>
              <p className="text-xs text-gray-600 mt-2">Successfully completed</p>
            </div>
            <div className="w-24 h-16 bg-gray-200 rounded-lg text-center flex items-center justify-center">
              <span className="text-2xl">✅</span>
            </div>
          </div>
        </div>

        {/* Conversion Rate */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="font-bold text-gray-800 mb-4">Conversion Rate</h3>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-4xl font-bold text-primary">{stats.conversionRate}%</p>
              <p className="text-xs text-gray-600 mt-2">Mentee-to-session</p>
            </div>
            <div className="w-24 h-16 bg-gray-200 rounded-lg text-center flex items-center justify-center">
              <span className="text-2xl">📈</span>
            </div>
          </div>
        </div>
      </div>

      {/* Management Tabs */}
      <div className="bg-white rounded-lg shadow-md">
        {/* Tab Navigation */}
        <div className="flex border-b overflow-x-auto">
          {['overview', 'mentors', 'mentees', 'sessions'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-4 font-semibold whitespace-nowrap transition ${
                activeTab === tab
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 rounded-lg p-6 border border-blue-200">
                  <h3 className="font-bold text-gray-800 mb-3">Quick Actions</h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setActiveTab('mentors')}
                      className="w-full bg-primary text-white py-2 rounded hover:bg-secondary transition text-sm"
                    >
                      Manage Mentors
                    </button>
                    <button
                      onClick={() => setActiveTab('mentees')}
                      className="w-full bg-success text-white py-2 rounded hover:bg-green-600 transition text-sm"
                    >
                      Manage Mentees
                    </button>
                    <button
                      onClick={() => setActiveTab('sessions')}
                      className="w-full bg-purple-600 text-white py-2 rounded hover:bg-purple-700 transition text-sm"
                    >
                      Manage Sessions
                    </button>
                    <button className="w-full bg-warning text-white py-2 rounded hover:bg-orange-600 transition text-sm">
                      View Reports
                    </button>
                  </div>
                </div>

                <div className="bg-green-50 rounded-lg p-6 border border-green-200">
                  <h3 className="font-bold text-gray-800 mb-3">Platform Stats</h3>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li>✓ <span className="font-semibold">Peak Hours:</span> 6-8 PM</li>
                    <li>✓ <span className="font-semibold">Avg. Session Length:</span> 58 min</li>
                    <li>✓ <span className="font-semibold">Mentor Availability:</span> 92%</li>
                    <li>✓ <span className="font-semibold">Customer Satisfaction:</span> 4.7/5</li>
                  </ul>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-bold text-gray-800 mb-4">Recent Activity</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 pb-3 border-b">
                    <span className="text-green-600 font-bold">+</span>
                    <div>
                      <p className="font-semibold text-gray-800">New Mentee Registration</p>
                      <p className="text-gray-600 text-xs">2 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 pb-3 border-b">
                    <span className="text-blue-600 font-bold">📅</span>
                    <div>
                      <p className="font-semibold text-gray-800">New Session Scheduled</p>
                      <p className="text-gray-600 text-xs">5 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-purple-600 font-bold">✅</span>
                    <div>
                      <p className="font-semibold text-gray-800">Session Completed</p>
                      <p className="text-gray-600 text-xs">12 minutes ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Mentors Tab */}
          {activeTab === 'mentors' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-800">Mentors List</h3>
                <button className="bg-primary text-white px-4 py-2 rounded hover:bg-secondary transition text-sm">
                  + Add Mentor
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Name</th>
                      <th className="px-4 py-3 text-left font-semibold">Expertise</th>
                      <th className="px-4 py-3 text-left font-semibold">Sessions</th>
                      <th className="px-4 py-3 text-left font-semibold">Rating</th>
                      <th className="px-4 py-3 text-left font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="px-4 py-3">Sarah Johnson</td>
                      <td className="px-4 py-3">Web Development</td>
                      <td className="px-4 py-3">45</td>
                      <td className="px-4 py-3">4.9⭐</td>
                      <td className="px-4 py-3">
                        <button className="text-primary hover:text-secondary">Edit</button>
                      </td>
                    </tr>
                    <tr className="border-t bg-gray-50">
                      <td className="px-4 py-3">Michael Chen</td>
                      <td className="px-4 py-3">Machine Learning</td>
                      <td className="px-4 py-3">32</td>
                      <td className="px-4 py-3">4.8⭐</td>
                      <td className="px-4 py-3">
                        <button className="text-primary hover:text-secondary">Edit</button>
                      </td>
                    </tr>
                    <tr className="border-t">
                      <td className="px-4 py-3">Emily Rodriguez</td>
                      <td className="px-4 py-3">Product Management</td>
                      <td className="px-4 py-3">28</td>
                      <td className="px-4 py-3">4.7⭐</td>
                      <td className="px-4 py-3">
                        <button className="text-primary hover:text-secondary">Edit</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Mentees Tab */}
          {activeTab === 'mentees' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-800">Mentees List</h3>
                <button className="bg-success text-white px-4 py-2 rounded hover:bg-green-600 transition text-sm">
                  + Add Mentee
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Name</th>
                      <th className="px-4 py-3 text-left font-semibold">Email</th>
                      <th className="px-4 py-3 text-left font-semibold">Joined</th>
                      <th className="px-4 py-3 text-left font-semibold">Sessions</th>
                      <th className="px-4 py-3 text-left font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="px-4 py-3">John Doe</td>
                      <td className="px-4 py-3">john@example.com</td>
                      <td className="px-4 py-3">Jan 15, 2026</td>
                      <td className="px-4 py-3">3</td>
                      <td className="px-4 py-3">
                        <button className="text-primary hover:text-secondary">Edit</button>
                      </td>
                    </tr>
                    <tr className="border-t bg-gray-50">
                      <td className="px-4 py-3">Jane Smith</td>
                      <td className="px-4 py-3">jane@example.com</td>
                      <td className="px-4 py-3">Jan 20, 2026</td>
                      <td className="px-4 py-3">5</td>
                      <td className="px-4 py-3">
                        <button className="text-primary hover:text-secondary">Edit</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Sessions Tab */}
          {activeTab === 'sessions' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-gray-800">Sessions Management</h3>
                <button className="bg-primary text-white px-4 py-2 rounded hover:bg-secondary transition text-sm">
                  + Schedule Session
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold">Mentor</th>
                      <th className="px-4 py-3 text-left font-semibold">Mentee</th>
                      <th className="px-4 py-3 text-left font-semibold">Date</th>
                      <th className="px-4 py-3 text-left font-semibold">Status</th>
                      <th className="px-4 py-3 text-left font-semibold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t">
                      <td className="px-4 py-3">Sarah Johnson</td>
                      <td className="px-4 py-3">John Doe</td>
                      <td className="px-4 py-3">Feb 26, 2026</td>
                      <td className="px-4 py-3"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">Scheduled</span></td>
                      <td className="px-4 py-3">
                        <button className="text-primary hover:text-secondary">Edit</button>
                      </td>
                    </tr>
                    <tr className="border-t bg-gray-50">
                      <td className="px-4 py-3">Michael Chen</td>
                      <td className="px-4 py-3">Jane Smith</td>
                      <td className="px-4 py-3">Feb 28, 2026</td>
                      <td className="px-4 py-3"><span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">Completed</span></td>
                      <td className="px-4 py-3">
                        <button className="text-primary hover:text-secondary">View</button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
