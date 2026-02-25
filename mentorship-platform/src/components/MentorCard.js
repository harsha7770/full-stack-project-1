import React from 'react';
import { Link } from 'react-router-dom';

const MentorCard = ({ mentor, onSelect, onSchedule }) => {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6 flex flex-col">
      {/* Avatar */}
      <div className="flex justify-center mb-4">
        <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-2xl">
          {mentor.avatar || '👤'}
        </div>
      </div>

      {/* Name and Title */}
      <h3 className="text-xl font-bold text-center mb-2">{mentor.fullName}</h3>
      <p className="text-primary text-center font-semibold mb-4">{mentor.expertise}</p>

      {/* Rating */}
      <div className="flex justify-center items-center mb-4">
        <div className="flex text-yellow-400">
          {'⭐'.repeat(Math.floor(mentor.rating || 0))}
        </div>
        <span className="ml-2 text-gray-600">
          {mentor.rating?.toFixed(1) || 'N/A'} ({mentor.reviewCount || 0} reviews)
        </span>
      </div>

      {/* Bio */}
      <p className="text-gray-600 text-sm mb-4 flex-grow">
        {mentor.bio}
      </p>

      {/* Skills */}
      <div className="mb-4">
        <p className="text-sm font-semibold text-gray-700 mb-2">Skills:</p>
        <div className="flex flex-wrap gap-2">
          {mentor.skills?.map((skill, idx) => (
            <span
              key={idx}
              className="bg-primary text-white text-xs px-3 py-1 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div className="mb-4 pb-4 border-b">
        <p className="text-sm text-gray-600">
          <span className="font-semibold">Experience:</span> {mentor.yearsOfExperience || 'N/A'} years
        </p>
      </div>

      {/* Price */}
      <div className="text-center mb-4">
        <p className="text-2xl font-bold text-primary">
          ${mentor.hourlyRate || '0'}/hr
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={() => onSelect?.(mentor)}
          className="flex-1 bg-primary text-white py-2 rounded hover:bg-secondary transition font-semibold"
        >
          View Profile
        </button>
        <button
          onClick={() => onSchedule?.(mentor)}
          className="flex-1 bg-success text-white py-2 rounded hover:bg-green-600 transition font-semibold"
        >
          Schedule
        </button>
      </div>
    </div>
  );
};

export default MentorCard;
