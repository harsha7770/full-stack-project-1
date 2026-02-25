import React, { useState } from 'react';

// Mock progress data
const MOCK_PROGRESS = {
  goals: [
    {
      id: 1,
      title: 'Master React Hooks',
      description: 'Learn and practice React Hooks for state management',
      progress: 75,
      status: 'in-progress',
      dueDate: '2026-04-01',
      mentor: 'Sarah Johnson',
    },
    {
      id: 2,
      title: 'Build Full-Stack Project',
      description: 'Complete a full-stack MERN application',
      progress: 45,
      status: 'in-progress',
      dueDate: '2026-05-15',
      mentor: 'Michael Chen',
    },
    {
      id: 3,
      title: 'Improve Interview Skills',
      description: 'Practice technical and behavioral interviews',
      progress: 100,
      status: 'completed',
      dueDate: '2026-02-20',
      mentor: 'James Wilson',
    },
  ],
  milestones: [
    {
      id: 1,
      title: 'Completed React Basics Course',
      description: 'Finished online course on React fundamentals',
      date: '2026-01-15',
      mentorSession: 'Session with Sarah Johnson',
    },
    {
      id: 2,
      title: 'First Project Deployment',
      description: 'Deployed React application to production',
      date: '2026-01-25',
      mentorSession: 'Session with Sarah Johnson',
    },
    {
      id: 3,
      title: 'Career Discussion',
      description: 'Comprehensive career planning with James Wilson',
      date: '2026-02-10',
      mentorSession: 'Session with James Wilson',
    },
  ],
};

const ProgressTracker = () => {
  const [goals] = useState(MOCK_PROGRESS.goals);
  const [milestones] = useState(MOCK_PROGRESS.milestones);
  const [activeTab, setActiveTab] = useState('goals');

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'in-progress':
        return 'bg-blue-100 text-blue-800';
      case 'not-started':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = (progress) => {
    if (progress >= 75) return 'bg-success';
    if (progress >= 50) return 'bg-warning';
    return 'bg-primary';
  };

  const completedGoals = goals.filter(g => g.status === 'completed').length;
  const inProgressGoals = goals.filter(g => g.status === 'in-progress').length;
  const overallProgress = Math.round(
    goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length
  );

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Progress Tracking</h1>
        <p className="text-gray-600">Monitor your goals and achievements</p>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {/* Overall Progress */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Overall Progress</p>
          <div className="flex items-end gap-4">
            <p className="text-4xl font-bold text-primary">{overallProgress}%</p>
            <div className="w-full h-2 bg-gray-200 rounded-full mb-1">
              <div
                className="h-full bg-primary rounded-full transition-all"
                style={{ width: `${overallProgress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* In Progress Goals */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm">In Progress</p>
          <p className="text-4xl font-bold text-warning">{inProgressGoals}</p>
          <p className="text-xs text-gray-600 mt-2">goal(s)</p>
        </div>

        {/* Completed Goals */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm">Completed</p>
          <p className="text-4xl font-bold text-success">{completedGoals}</p>
          <p className="text-xs text-gray-600 mt-2">goal(s)</p>
        </div>

        {/* Total Milestones */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <p className="text-gray-600 text-sm">Milestones</p>
          <p className="text-4xl font-bold text-primary">{milestones.length}</p>
          <p className="text-xs text-gray-600 mt-2">achieved</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab('goals')}
            className={`flex-1 py-4 px-6 font-semibold text-center transition ${
              activeTab === 'goals'
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Goals ({goals.length})
          </button>
          <button
            onClick={() => setActiveTab('milestones')}
            className={`flex-1 py-4 px-6 font-semibold text-center transition ${
              activeTab === 'milestones'
                ? 'border-b-2 border-primary text-primary'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Milestones ({milestones.length})
          </button>
        </div>

        {/* Goals Tab */}
        {activeTab === 'goals' && (
          <div className="p-6 space-y-6">
            {goals.map(goal => (
              <div key={goal.id} className="border rounded-lg p-6 hover:shadow-md transition">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800">{goal.title}</h3>
                    <p className="text-gray-600 text-sm mt-1">{goal.description}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(goal.status)}`}>
                    {goal.status.replace('-', ' ').toUpperCase()}
                  </span>
                </div>

                <div className="space-y-3">
                  {/* Progress Bar */}
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Progress</span>
                      <span className="text-sm font-bold text-primary">{goal.progress}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${getProgressColor(goal.progress)} transition-all`}
                        style={{ width: `${goal.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Due Date</p>
                      <p className="font-semibold text-gray-800">{new Date(goal.dueDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Mentor</p>
                      <p className="font-semibold text-gray-800">{goal.mentor}</p>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-4 flex gap-2">
                  <button className="flex-1 bg-primary text-white py-2 rounded hover:bg-secondary transition text-sm font-semibold">
                    Update Progress
                  </button>
                  {goal.status !== 'completed' && (
                    <button className="flex-1 bg-gray-200 text-gray-800 py-2 rounded hover:bg-gray-300 transition text-sm font-semibold">
                      Mark Complete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Milestones Tab */}
        {activeTab === 'milestones' && (
          <div className="p-6">
            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <div key={milestone.id} className="flex gap-4">
                  {/* Timeline */}
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-success text-white flex items-center justify-center font-bold">
                      ✓
                    </div>
                    {index !== milestones.length - 1 && (
                      <div className="w-1 h-16 bg-success mt-2"></div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 pb-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="font-bold text-gray-800">{milestone.title}</h4>
                      <p className="text-gray-600 text-sm mt-2">{milestone.description}</p>
                      <div className="flex justify-between items-center mt-3">
                        <span className="text-xs text-gray-600">
                          📅 {new Date(milestone.date).toLocaleDateString()}
                        </span>
                        <span className="text-xs text-primary font-semibold">
                          {milestone.mentorSession}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add Milestone Button */}
            <div className="mt-8 text-center">
              <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-secondary transition font-semibold">
                Add New Milestone
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Progress Insights */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tips */}
        <div className="bg-blue-50 rounded-lg border border-blue-200 p-6">
          <h3 className="font-bold text-gray-800 mb-4">💡 Tips for Success</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>✓ Schedule regular sessions with your mentor</li>
            <li>✓ Take detailed notes during each session</li>
            <li>✓ Complete assignments between meetings</li>
            <li>✓ Provide feedback on mentor suggestions</li>
            <li>✓ Celebrate your milestones!</li>
          </ul>
        </div>

        {/* Next Steps */}
        <div className="bg-green-50 rounded-lg border border-green-200 p-6">
          <h3 className="font-bold text-gray-800 mb-4">🎯 Recommended Next Steps</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>1. Complete React Hooks tutorial</li>
            <li>2. Build practice project</li>
            <li>3. Review code with mentor</li>
            <li>4. Prepare for interviews</li>
            <li>5. Apply for opportunities</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
