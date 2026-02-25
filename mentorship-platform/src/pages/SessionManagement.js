import React, { useState } from 'react';

const SessionManagement = () => {
  const [sessions] = useState([
    {
      id: 1,
      mentorName: 'Sarah Johnson',
      menteeName: 'John Doe',
      topic: 'React Advanced Patterns',
      date: '2026-02-26',
      time: '10:00 AM',
      duration: 60,
      status: 'scheduled',
    },
    {
      id: 2,
      mentorName: 'Michael Chen',
      menteeName: 'Jane Smith',
      topic: 'Machine Learning Basics',
      date: '2026-02-28',
      time: '2:00 PM',
      duration: 90,
      status: 'completed',
    },
    {
      id: 3,
      mentorName: 'Emily Rodriguez',
      menteeName: 'Bob Wilson',
      topic: 'Product Strategy',
      date: '2026-03-05',
      time: '3:00 PM',
      duration: 60,
      status: 'scheduled',
    },
  ]);

  const getStatusColor = (status) => {
    return status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800';
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Session Management</h1>
          <p className="text-gray-600">Monitor and manage all mentoring sessions</p>
        </div>
        <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-secondary transition font-bold">
          + Schedule Session
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm">Total Sessions</p>
          <p className="text-4xl font-bold text-primary mt-2">{sessions.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm">Completed</p>
          <p className="text-4xl font-bold text-success mt-2">
            {sessions.filter(s => s.status === 'completed').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm">Scheduled</p>
          <p className="text-4xl font-bold text-warning mt-2">
            {sessions.filter(s => s.status === 'scheduled').length}
          </p>
        </div>
      </div>

      {/* Sessions Table */}
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Mentor</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Mentee</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Topic</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Date</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Time</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Duration</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Status</th>
                <th className="px-6 py-4 text-left font-semibold text-gray-800">Action</th>
              </tr>
            </thead>
            <tbody>
              {sessions.map((session, idx) => (
                <tr key={session.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-6 py-4 font-semibold text-gray-800">{session.mentorName}</td>
                  <td className="px-6 py-4 text-gray-600">{session.menteeName}</td>
                  <td className="px-6 py-4 text-gray-600">{session.topic}</td>
                  <td className="px-6 py-4 text-gray-600">{new Date(session.date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-gray-600">{session.time}</td>
                  <td className="px-6 py-4 text-gray-600">{session.duration} mins</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(session.status)}`}>
                      {session.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <button className="text-primary hover:text-secondary font-semibold">Edit</button>
                      <button className="text-danger hover:text-red-600 font-semibold">Cancel</button>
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

export default SessionManagement;
