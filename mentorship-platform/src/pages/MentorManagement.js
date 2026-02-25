import React, { useState } from 'react';

const MentorManagement = () => {
  const [mentors] = useState([
    {
      id: 1,
      fullName: 'Sarah Johnson',
      email: 'sarah@example.com',
      expertise: 'Web Development',
      yearsOfExperience: 8,
      rating: 4.9,
      sessions: 45,
      status: 'active',
    },
    {
      id: 2,
      fullName: 'Michael Chen',
      email: 'michael@example.com',
      expertise: 'Machine Learning',
      yearsOfExperience: 6,
      rating: 4.8,
      sessions: 32,
      status: 'active',
    },
    {
      id: 3,
      fullName: 'Emily Rodriguez',
      email: 'emily@example.com',
      expertise: 'Product Management',
      yearsOfExperience: 10,
      rating: 4.7,
      sessions: 28,
      status: 'active',
    },
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    expertise: '',
    yearsOfExperience: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddMentor = () => {
    if (formData.fullName && formData.email && formData.expertise) {
      alert('Mentor added successfully!');
      setFormData({ fullName: '', email: '', expertise: '', yearsOfExperience: '' });
      setShowForm(false);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Mentor Management</h1>
          <p className="text-gray-600">Add, edit, and manage mentors on the platform</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-secondary transition font-bold"
        >
          + Add Mentor
        </button>
      </div>

      {/* Add Mentor Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Add New Mentor</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Expertise</label>
              <input
                type="text"
                name="expertise"
                value={formData.expertise}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Years of Experience</label>
              <input
                type="number"
                name="yearsOfExperience"
                value={formData.yearsOfExperience}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
          <div className="mt-6 flex gap-3">
            <button
              onClick={handleAddMentor}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition"
            >
              Add Mentor
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="bg-gray-300 text-gray-800 px-6 py-2 rounded-lg hover:bg-gray-400 transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Mentors Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Name</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Email</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Expertise</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Experience</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Rating</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Sessions</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Status</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Action</th>
              </tr>
            </thead>
            <tbody>
              {mentors.map((mentor, idx) => (
                <tr key={mentor.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 font-semibold text-gray-800">{mentor.fullName}</td>
                  <td className="px-6 py-4 text-gray-600">{mentor.email}</td>
                  <td className="px-6 py-4 text-gray-600">{mentor.expertise}</td>
                  <td className="px-6 py-4 text-gray-600">{mentor.yearsOfExperience} years</td>
                  <td className="px-6 py-4 text-gray-600">{mentor.rating}⭐</td>
                  <td className="px-6 py-4 text-gray-600">{mentor.sessions}</td>
                  <td className="px-6 py-4">
                    <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
                      {mentor.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <button className="text-primary hover:text-secondary font-semibold">Edit</button>
                      <button className="text-danger hover:text-red-600 font-semibold">Remove</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MentorManagement;
