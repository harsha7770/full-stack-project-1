import React from 'react';

const SessionCard = ({ session, onCancel, onReschedule, userRole }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      case 'in-progress':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const isPastDate = new Date(session.scheduledDate) < new Date();

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-bold">
            {userRole === 'admin'
              ? `${session.mentee?.fullName} ↔ ${session.mentor?.fullName}`
              : `Session with ${session.mentor?.fullName || 'Unknown Mentor'}`
            }
          </h3>
          <p className="text-gray-600 text-sm mt-1">
            {session.sessionTopic || 'General Mentoring'}
          </p>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(session.status)}`}>
          {session.status?.replace('-', ' ').toUpperCase()}
        </span>
      </div>

      {/* Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 pb-4 border-b">
        {/* Date and Time */}
        <div>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">📅 Date:</span> {new Date(session.scheduledDate).toLocaleDateString()}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">⏰ Time:</span> {session.scheduledTime || 'Not specified'}
          </p>
        </div>

        {/* Duration and Type */}
        <div>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">⏱️ Duration:</span> {session.duration || '60'} minutes
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">📍 Mode:</span> {session.sessionMode || 'Virtual'}
          </p>
        </div>
      </div>

      {/* Meeting Link */}
      {session.meetingLink && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-2">
            <span className="font-semibold">Meeting Link:</span>
          </p>
          <a
            href={session.meetingLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:text-secondary text-sm break-all"
          >
            {session.meetingLink}
          </a>
        </div>
      )}

      {/* Notes */}
      {session.notes && (
        <div className="mb-4 p-3 bg-gray-50 rounded">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">📝 Notes:</span> {session.notes}
          </p>
        </div>
      )}

      {/* Actions */}
      {!isPastDate && session.status !== 'cancelled' && (
        <div className="flex gap-2">
          <button
            onClick={() => onReschedule?.(session)}
            className="flex-1 bg-primary text-white py-2 rounded hover:bg-secondary transition text-sm font-semibold"
          >
            Reschedule
          </button>
          <button
            onClick={() => onCancel?.(session)}
            className="flex-1 bg-danger text-white py-2 rounded hover:bg-red-600 transition text-sm font-semibold"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Past Session Info */}
      {isPastDate && (
        <div className="text-center text-sm text-gray-500">
          This session is in the past
        </div>
      )}
    </div>
  );
};

export default SessionCard;
