import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MentorCard from '../components/MentorCard';
import ErrorAlert from '../components/ErrorAlert';

// Mock mentor data
const MOCK_MENTORS = [
  {
    id: 1,
    fullName: 'Sarah Johnson',
    expertise: 'Web Development',
    bio: 'Full-stack developer with 8 years of experience building scalable web applications.',
    skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
    yearsOfExperience: 8,
    rating: 4.9,
    reviewCount: 45,
    hourlyRate: 75,
    avatar: '👩‍💻',
  },
  {
    id: 2,
    fullName: 'Michael Chen',
    expertise: 'Machine Learning',
    bio: 'ML Engineer at tech giant with expertise in computer vision and NLP.',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Data Science'],
    yearsOfExperience: 6,
    rating: 4.8,
    reviewCount: 32,
    hourlyRate: 100,
    avatar: '👨‍💻',
  },
  {
    id: 3,
    fullName: 'Emily Rodriguez',
    expertise: 'Product Management',
    bio: 'Product manager with 10+ years of experience launching successful SaaS products.',
    skills: ['Strategy', 'Roadmapping', 'User Research', 'Analytics'],
    yearsOfExperience: 10,
    rating: 4.7,
    reviewCount: 28,
    hourlyRate: 85,
    avatar: '👩‍🔬',
  },
  {
    id: 4,
    fullName: 'David Smith',
    expertise: 'DevOps & Cloud',
    bio: 'Cloud architect specializing in Kubernetes, Docker, and infrastructure automation.',
    skills: ['Kubernetes', 'Docker', 'AWS', 'CI/CD'],
    yearsOfExperience: 7,
    rating: 4.6,
    reviewCount: 24,
    hourlyRate: 90,
    avatar: '👨‍🔧',
  },
  {
    id: 5,
    fullName: 'Lisa Wang',
    expertise: 'UI/UX Design',
    bio: 'Design lead focused on creating user-centered solutions and design systems.',
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
    yearsOfExperience: 6,
    rating: 4.9,
    reviewCount: 35,
    hourlyRate: 70,
    avatar: '👩‍🎨',
  },
  {
    id: 6,
    fullName: 'James Wilson',
    expertise: 'Career Development',
    bio: 'Executive coach helping professionals navigate career transitions and growth.',
    skills: ['Leadership', 'Communication', 'Negotiation', 'Personal Branding'],
    yearsOfExperience: 12,
    rating: 4.8,
    reviewCount: 50,
    hourlyRate: 95,
    avatar: '👨‍💼',
  },
];

const MentorList = () => {
  const navigate = useNavigate();
  const [mentors, setMentors] = useState(MOCK_MENTORS);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedExpertise, setSelectedExpertise] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [error, setError] = useState('');
  const [loading,] = useState(false);

  const expertiseOptions = ['All', ...new Set(MOCK_MENTORS.map(m => m.expertise))];
  const experienceOptions = ['All', '0-3 years', '3-6 years', '6-10 years', '10+ years'];

  const filterMentors = () => {
    let filtered = MOCK_MENTORS;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(mentor =>
        mentor.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.expertise.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mentor.skills.some(skill =>
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }

    // Expertise filter
    if (selectedExpertise && selectedExpertise !== 'All') {
      filtered = filtered.filter(mentor => mentor.expertise === selectedExpertise);
    }

    // Experience filter
    if (selectedExperience && selectedExperience !== 'All') {
      const years = mentor => mentor.yearsOfExperience;
      if (selectedExperience === '0-3 years') {
        filtered = filtered.filter(mentor => years(mentor) <= 3);
      } else if (selectedExperience === '3-6 years') {
        filtered = filtered.filter(mentor => years(mentor) > 3 && years(mentor) <= 6);
      } else if (selectedExperience === '6-10 years') {
        filtered = filtered.filter(mentor => years(mentor) > 6 && years(mentor) <= 10);
      } else if (selectedExperience === '10+ years') {
        filtered = filtered.filter(mentor => years(mentor) > 10);
      }
    }

    setMentors(filtered);
  };

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
  };

  const handleExpertiseChange = (e) => {
    setSelectedExpertise(e.target.value);
  };

  const handleExperienceChange = (e) => {
    setSelectedExperience(e.target.value);
  };

  const handleApplyFilters = () => {
    filterMentors();
  };

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedExpertise('');
    setSelectedExperience('');
    setMentors(MOCK_MENTORS);
  };

  const handleSchedule = (mentor) => {
    navigate('/schedule-session', { state: { selectedMentor: mentor } });
  };

  const handleSelectMentor = (mentor) => {
    navigate(`/mentor/${mentor.id}`, { state: { mentor } });
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">Find a Mentor</h1>
        <p className="text-gray-600 text-lg">
          Browse and connect with experienced professionals across various domains
        </p>
      </div>

      {/* Error Alert */}
      {error && <ErrorAlert message={error} onDismiss={() => setError('')} />}

      {/* Search and Filter Section */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Search
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearch}
              placeholder="Name, skill, or expertise..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          {/* Expertise Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Expertise
            </label>
            <select
              value={selectedExpertise}
              onChange={handleExpertiseChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {expertiseOptions.map(expertise => (
                <option key={expertise} value={expertise === 'All' ? '' : expertise}>
                  {expertise}
                </option>
              ))}
            </select>
          </div>

          {/* Experience Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Experience
            </label>
            <select
              value={selectedExperience}
              onChange={handleExperienceChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {experienceOptions.map(experience => (
                <option key={experience} value={experience === 'All' ? '' : experience}>
                  {experience}
                </option>
              ))}
            </select>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col justify-end gap-2">
            <button
              onClick={handleApplyFilters}
              className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-secondary transition font-semibold"
            >
              Apply
            </button>
            <button
              onClick={handleResetFilters}
              className="bg-gray-300 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-400 transition font-semibold"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
        </div>
      ) : mentors.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600 text-lg">No mentors found matching your criteria.</p>
          <button
            onClick={handleResetFilters}
            className="mt-4 bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div>
          <p className="text-gray-600 mb-6">
            Found <span className="font-bold text-primary">{mentors.length}</span> mentor{mentors.length !== 1 ? 's' : ''}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mentors.map(mentor => (
              <MentorCard
                key={mentor.id}
                mentor={mentor}
                onSelect={handleSelectMentor}
                onSchedule={handleSchedule}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MentorList;
