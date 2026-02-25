import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ErrorAlert from '../components/ErrorAlert';

const ScheduleSession = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const selectedMentor = location.state?.selectedMentor || null;

  const [mentorSearch, setMentorSearch] = useState(selectedMentor?.fullName || '');
  const [selectedMentorData, setSelectedMentorData] = useState(selectedMentor || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    sessionTopic: '',
    sessionDate: '',
    sessionTime: '',
    duration: '60',
    sessionMode: 'virtual',
    meetingLink: '',
    notes: '',
  });

  const mockMentors = [
    { id: 1, fullName: 'Sarah Johnson' },
    { id: 2, fullName: 'Michael Chen' },
    { id: 3, fullName: 'Emily Rodriguez' },
    { id: 4, fullName: 'David Smith' },
    { id: 5, fullName: 'Lisa Wang' },
    { id: 6, fullName: 'James Wilson' },
  ];

  const handleMentorSearch = (value) => {
    setMentorSearch(value);
    const mentor = mockMentors.find(m =>
      m.fullName.toLowerCase().includes(value.toLowerCase())
    );
    setSelectedMentorData(mentor || null);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    if (!selectedMentorData) {
      setError('Please select a mentor');
      return false;
    }
    if (!formData.sessionTopic) {
      setError('Session topic is required');
      return false;
    }
    if (!formData.sessionDate) {
      setError('Session date is required');
      return false;
    }
    if (!formData.sessionTime) {
      setError('Session time is required');
      return false;
    }
    const selectedDateTime = new Date(`${formData.sessionDate}T${formData.sessionTime}`);
    if (selectedDateTime < new Date()) {
      setError('Session must be scheduled in the future');
      return false;
    }
    if (formData.sessionMode === 'virtual' && !formData.meetingLink) {
      setError('Meeting link is required for virtual sessions');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    try {
      // Simulate API call
      const sessionData = {
        id: Date.now().toString(),
        mentorId: selectedMentorData.id,
        mentor: selectedMentorData,
        menteeId: user.id,
        mentee: { fullName: user.fullName, email: user.email },
        ...formData,
        status: 'scheduled',
        createdAt: new Date(),
      };

      // Here you would make an API call to save the session
      console.log('Session scheduled:', sessionData);

      setSuccess('Session scheduled successfully! You will receive a confirmation email shortly.');
      setTimeout(() => {
        navigate('/mentee/dashboard');
      }, 2000);
    } catch (err) {
      setError(err.message || 'Failed to schedule session');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Schedule a Session</h1>
        <p className="text-gray-600">Book a mentoring session with an expert</p>
      </div>

      {/* Success Message */}
      {success && (
        <div className="bg-green-100 text-green-800 border-l-4 border-green-500 p-4 mb-6 rounded">
          {success}
        </div>
      )}

      {/* Error Alert */}
      {error && <ErrorAlert message={error} onDismiss={() => setError('')} />}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Form */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-md p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Mentor Selection */}
            <div>
              <label htmlFor="mentor" className="block text-sm font-semibold text-gray-700 mb-2">
                Select Mentor *
              </label>
              <input
                type="text"
                value={mentorSearch}
                onChange={(e) => handleMentorSearch(e.target.value)}
                placeholder="Search mentor name..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
              {selectedMentorData && (
                <div className="mt-3 p-3 bg-blue-50 rounded border border-blue-200">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Selected:</span> {selectedMentorData.fullName}
                  </p>
                </div>
              )}
            </div>

            {/* Session Topic */}
            <div>
              <label htmlFor="sessionTopic" className="block text-sm font-semibold text-gray-700 mb-2">
                Session Topic *
              </label>
              <input
                type="text"
                id="sessionTopic"
                name="sessionTopic"
                value={formData.sessionTopic}
                onChange={handleChange}
                placeholder="e.g., Career Growth, Technical Skills, Project Review"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="sessionDate" className="block text-sm font-semibold text-gray-700 mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  id="sessionDate"
                  name="sessionDate"
                  value={formData.sessionDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <div>
                <label htmlFor="sessionTime" className="block text-sm font-semibold text-gray-700 mb-2">
                  Time *
                </label>
                <input
                  type="time"
                  id="sessionTime"
                  name="sessionTime"
                  value={formData.sessionTime}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Duration and Mode */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="duration" className="block text-sm font-semibold text-gray-700 mb-2">
                  Duration (minutes)
                </label>
                <select
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="30">30 minutes</option>
                  <option value="60">1 hour</option>
                  <option value="90">1.5 hours</option>
                  <option value="120">2 hours</option>
                </select>
              </div>
              <div>
                <label htmlFor="sessionMode" className="block text-sm font-semibold text-gray-700 mb-2">
                  Session Mode
                </label>
                <select
                  id="sessionMode"
                  name="sessionMode"
                  value={formData.sessionMode}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="virtual">Virtual</option>
                  <option value="in-person">In-Person</option>
                  <option value="phone">Phone Call</option>
                </select>
              </div>
            </div>

            {/* Meeting Link */}
            {formData.sessionMode === 'virtual' && (
              <div>
                <label htmlFor="meetingLink" className="block text-sm font-semibold text-gray-700 mb-2">
                  Meeting Link *
                </label>
                <input
                  type="url"
                  id="meetingLink"
                  name="meetingLink"
                  value={formData.meetingLink}
                  onChange={handleChange}
                  placeholder="https://zoom.us/j/..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            )}

            {/* Notes */}
            <div>
              <label htmlFor="notes" className="block text-sm font-semibold text-gray-700 mb-2">
                Additional Notes
              </label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any additional information for the mentor..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                rows="4"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-secondary transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Scheduling...' : 'Schedule Session'}
            </button>
          </form>
        </div>

        {/* Card Summary */}
        {selectedMentorData && (
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-20">
              <h3 className="text-lg font-bold mb-4">Session Summary</h3>
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-600 font-semibold">MENTOR</p>
                  <p className="text-gray-800">{selectedMentorData.fullName}</p>
                </div>

                {formData.sessionTopic && (
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">TOPIC</p>
                    <p className="text-gray-800">{formData.sessionTopic}</p>
                  </div>
                )}

                {formData.sessionDate && (
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">DATE & TIME</p>
                    <p className="text-gray-800">
                      {new Date(`${formData.sessionDate}T${formData.sessionTime}`).toLocaleString()}
                    </p>
                  </div>
                )}

                {formData.duration && (
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">DURATION</p>
                    <p className="text-gray-800">{formData.duration} minutes</p>
                  </div>
                )}

                {formData.sessionMode && (
                  <div>
                    <p className="text-xs text-gray-600 font-semibold">MODE</p>
                    <p className="text-gray-800 capitalize">{formData.sessionMode}</p>
                  </div>
                )}

                <div className="border-t pt-4">
                  <p className="text-xs text-gray-600 font-semibold">ESTIMATED COST</p>
                  <p className="text-2xl font-bold text-primary">
                    ${(75 * (formData.duration / 60)).toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScheduleSession;
