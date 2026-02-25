import React, { useState } from 'react';

const AdminProgressTracking = () => {
  const [mentees] = useState([
    {
      id: 1,
      name: 'John Doe',
      mentor: 'Sarah Johnson',
      progress: 75,
      completedGoals: 3,
      totalGoals: 4,
      milestones: 5,
    },
    {
      id: 2,
      name: 'Jane Smith',
      mentor: 'Michael Chen',
      progress: 60,
      completedGoals: 2,
      totalGoals: 4,
      milestones: 3,
    },
    {
      id: 3,
      name: 'Bob Wilson',
      mentor: 'Emily Rodriguez',
      progress: 90,
      completedGoals: 4,
      totalGoals: 4,
      milestones: 6,
    },
  ]);

  const getProgressColor = (progress) => {
    if (progress >= 75) return 'bg-success';
    if (progress >= 50) return 'bg-warning';
    return 'bg-primary';
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Progress Tracking</h1>
        <p className="text-gray-600">Monitor mentee progress and achievements</p>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm">Total Mentees</p>
          <p className="text-4xl font-bold text-primary mt-2">{mentees.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm">Avg. Progress</p>
          <p className="text-4xl font-bold text-primary mt-2">
            {Math.round(mentees.reduce((sum, m) => sum + m.progress, 0) / mentees.length)}%
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm">Total Goals Completed</p>
          <p className="text-4xl font-bold text-success mt-2">
            {mentees.reduce((sum, m) => sum + m.completedGoals, 0)}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm">Total Milestones</p>
          <p className="text-4xl font-bold text-warning mt-2">
            {mentees.reduce((sum, m) => sum + m.milestones, 0)}
          </p>
        </div>
      </div>

      {/* Mentee Progress Cards */}
      <div className="space-y-6">
        {mentees.map(mentee => (
          <div key={mentee.id} className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{mentee.name}</h3>
                <p className="text-gray-600 text-sm">Mentor: {mentee.mentor}</p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold text-primary">{mentee.progress}%</p>
                <p className="text-xs text-gray-600">Overall Progress</p>
              </div>
            </div>

            <div className="mb-6">
              <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${getProgressColor(mentee.progress)} transition-all`}
                  style={{ width: `${mentee.progress}%` }}
                ></div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-6 border-b">
              <div>
                <p className="text-gray-600 text-sm">Goals Completed</p>
                <p className="text-2xl font-bold text-success mt-1">
                  {mentee.completedGoals}/{mentee.totalGoals}
                </p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Milestones Achieved</p>
                <p className="text-2xl font-bold text-primary mt-1">{mentee.milestones}</p>
              </div>
              <div>
                <p className="text-gray-600 text-sm">Status</p>
                <p className={`text-lg font-bold mt-1 ${mentee.progress >= 75 ? 'text-success' : 'text-warning'}`}>
                  {mentee.progress >= 75 ? 'On Track' : 'In Progress'}
                </p>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button className="bg-primary text-white px-4 py-2 rounded hover:bg-secondary transition text-sm">
                View Details
              </button>
              <button className="bg-gray-200 text-gray-800 px-4 py-2 rounded hover:bg-gray-300 transition text-sm">
                Send Message
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Export Button */}
      <div className="mt-12 text-center">
        <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-secondary transition font-bold">
          📊 Export Progress Report
        </button>
      </div>
    </div>
  );
};

export default AdminProgressTracking;
