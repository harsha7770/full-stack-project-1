import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import SessionCard from '../components/SessionCard';
import LoadingSpinner from '../components/LoadingSpinner';

// Mock data
const MOCK_SESSIONS = [
  {
    id: 1,
    mentor: { id: 1, fullName: 'Sarah Johnson' },
    mentee: { id: 1, fullName: 'John Doe' },
    scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    scheduledTime: '10:00 AM',
    sessionTopic: 'React Advanced Patterns',
    duration: 60,
    sessionMode: 'virtual',
    meetingLink: 'https://zoom.us/j/123456789',
    status: 'scheduled',
  },
  {
    id: 2,
    mentor: { id: 3, fullName: 'Emily Rodriguez' },
    mentee: { id: 1, fullName: 'John Doe' },
    scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    scheduledTime: '2:00 PM',
    sessionTopic: 'Career Path Strategy',
    duration: 90,
    sessionMode: 'virtual',
    meetingLink: 'https://zoom.us/j/987654321',
    status: 'scheduled',
  },
  {
    id: 3,
    mentor: { id: 5, fullName: 'Lisa Wang' },
    mentee: { id: 1, fullName: 'John Doe' },
    scheduledDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    scheduledTime: '3:00 PM',
    sessionTopic: 'Design System Review',
    duration: 60,
    sessionMode: 'virtual',
    meetingLink: 'https://zoom.us/j/111111111',
    status: 'completed',
  },
];

const MenteeDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalSessions: 0,
    completedSessions: 0,
    upcomingSessions: 0,
    progressPercentage: 0,
  });

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setSessions(MOCK_SESSIONS);
      
      const completed = MOCK_SESSIONS.filter(s => s.status === 'completed').length;
      const upcoming = MOCK_SESSIONS.filter(s => s.status === 'scheduled').length;
      
      setStats({
        totalSessions: MOCK_SESSIONS.length,
        completedSessions: completed,
        upcomingSessions: upcoming,
        progressPercentage: (completed / MOCK_SESSIONS.length) * 100,
      });
      
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleCancelSession = (session) => {
    if (window.confirm('Are you sure you want to cancel this session?')) {
      setSessions(sessions.filter(s => s.id !== session.id));
      alert('Session cancelled successfully');
    }
  };

  const handleRescheduleSession = (session) => {
    navigate('/schedule-session', { state: { selectedMentor: session.mentor } });
  };

  const upcomingSessions = sessions.filter(s => s.status === 'scheduled');
  const completedSessions = sessions.filter(s => s.status === 'completed');

  if (loading) {
    return <LoadingSpinner text="Loading your dashboard..." />;
  }

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Welcome, {user?.fullName}! 👋
        </h1>
        <p className="text-gray-600">Manage your mentoring sessions and track your progress</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {/* Total Sessions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Sessions</p>
              <p className="text-4xl font-bold text-primary">{stats.totalSessions}</p>
            </div>
            <div className="text-4xl">📊</div>
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Upcoming Sessions</p>
              <p className="text-4xl font-bold text-warning">{stats.upcomingSessions}</p>
            </div>
            <div className="text-4xl">📅</div>
          </div>
        </div>

        {/* Completed Sessions */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Completed Sessions</p>
              <p className="text-4xl font-bold text-success">{stats.completedSessions}</p>
            </div>
            <div className="text-4xl">✅</div>
          </div>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Progress</p>
              <p className="text-4xl font-bold text-primary">{Math.round(stats.progressPercentage)}%</p>
            </div>
            <div className="text-4xl">🎯</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white rounded-lg shadow-md p-8 mb-12">
        <h2 className="text-2xl font-bold mb-4">Need Help?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => navigate('/mentors')}
            className="bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition text-center"
          >
            Find a New Mentor
          </button>
          <button
            onClick={() => navigate('/schedule-session')}
            className="bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition text-center"
          >
            Schedule a Session
          </button>
          <button
            onClick={() => navigate('/mentee/progress')}
            className="bg-white text-primary px-6 py-3 rounded-lg font-bold hover:bg-gray-100 transition text-center"
          >
            View Progress
          </button>
        </div>
      </div>

      {/* Upcoming Sessions */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Upcoming Sessions</h2>
        {upcomingSessions.length === 0 ? (
          <div className="bg-gray-50 rounded-lg p-12 text-center">
            <p className="text-gray-600 text-lg mb-4">No upcoming sessions scheduled</p>
            <button
              onClick={() => navigate('/mentors')}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition"
            >
              Find a Mentor
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingSessions.map(session => (
              <SessionCard
                key={session.id}
                session={session}
                onCancel={handleCancelSession}
                onReschedule={handleRescheduleSession}
                userRole="mentee"
              />
            ))}
          </div>
        )}
      </div>

      {/* Completed Sessions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Completed Sessions</h2>
        {completedSessions.length === 0 ? (
          <div className="bg-gray-50 rounded-lg p-12 text-center">
            <p className="text-gray-600 text-lg">No completed sessions yet</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {completedSessions.map(session => (
              <SessionCard
                key={session.id}
                session={session}
                userRole="mentee"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MenteeDashboard;
