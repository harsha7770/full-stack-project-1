# 🎓 MentorHub - Online Mentorship & Coaching Platform

A comprehensive React-based frontend application for connecting mentors with mentees, managing mentorship sessions, and tracking professional growth.

## 📋 Problem Statement

MentorHub is an online mentorship and coaching platform designed to facilitate:
- **Mentor-Mentee Matching**: Connect experienced professionals with learners
- **Session Scheduling**: Easy-to-use interface for booking mentoring sessions
- **Progress Tracking**: Monitor development and achieve goals
- **Admin Management**: Comprehensive dashboard for platform administration

## ✨ Features Implemented

### 👥 User Roles & Access Control

#### Admin Dashboard
- View mentor and mentee statistics
- Manage mentor profiles and availability
- Manage mentee accounts and progress
- Monitor and manage mentorship sessions
- Track mentee development progress
- View platform analytics and engagement metrics

#### Mentee Features
- User registration and authentication
- Browse and search mentors by expertise
- Filter mentors by skills and experience
- Request and schedule mentoring sessions
- View upcoming sessions
- Track personal development progress
- Monitor completed milestones
- Update learning goals

### 🔐 Core Features

1. **Authentication & Authorization**
   - Secure login/registration system
   - Role-based access control (Admin/Mentee/Mentor)
   - Protected routes
   - Session persistence with localStorage

2. **Mentor Matching**
   - Browse mentor catalog
   - Search by name, expertise, and skills
   - Filter by expertise area and years of experience
   - View detailed mentor profiles with ratings

3. **Session Management**
   - Schedule sessions with date/time picker
   - Choose session mode (Virtual/In-Person/Phone)
   - Set session topics and duration
   - Add meeting links and notes
   - Reschedule and cancel sessions
   - View session history

4. **Progress Tracking**
   - Set and monitor learning goals
   - Track goal completion percentage
   - Record milestones and achievements
   - Visual progress indicators
   - Timeline view of accomplishments

5. **Admin Panel**
   - Dashboard with key metrics
   - Mentor management (CRUD operations)
   - Mentee management
   - Session monitoring
   - Progress analytics

## 🛠 Technology Stack

- **Frontend Framework**: React 18
- **Routing**: React Router DOM v6
- **State Management**: Context API
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons & Emojis**: Unicode characters
- **Build Tool**: Create React App

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.js              # Navigation header with role-based menu
│   ├── Footer.js              # Footer with links and information
│   ├── MentorCard.js          # Reusable mentor display card
│   ├── SessionCard.js         # Session information card
│   ├── ProtectedRoute.js      # Role-based route protection
│   ├── LoadingSpinner.js      # Loading state component
│   └── ErrorAlert.js          # Error message display
│
├── pages/
│   ├── Home.js                # Landing page
│   ├── Login.js               # Login form with role selection
│   ├── Register.js            # Registration form (Mentee/Mentor)
│   ├── MentorList.js          # Browse and search mentors
│   ├── ScheduleSession.js     # Session booking interface
│   ├── MenteeDashboard.js     # Mentee main dashboard
│   ├── ProgressTracker.js     # Goal and milestone tracking
│   ├── AdminDashboard.js      # Admin main dashboard
│   ├── MentorManagement.js    # Admin mentor management
│   ├── SessionManagement.js   # Admin session management
│   └── AdminProgressTracking.js # Admin progress monitoring
│
├── context/
│   └── AuthContext.js         # Authentication state management
│
├── services/
│   └── api.js                 # Axios API configuration and endpoints
│
├── styles/
│   └── (Tailwind CSS config)
│
├── App.js                     # Main app component with routing
├── App.css                    # Custom styles
├── index.js                   # React DOM render
└── index.css                  # Global styles (Tailwind imports)
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mentorship-platform
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install additional packages** (if not already installed)
   ```bash
   npm install react-router-dom axios
   npm install -D tailwindcss postcss autoprefixer
   ```

### Running the Application

#### Development Mode
```bash
npm start
```
Opens [http://localhost:3000](http://localhost:3000) in your browser.

#### Build for Production
```bash
npm run build
```
Creates an optimized production build in the `build` folder.

### Demo Credentials

**Mentee Account**
- Email: `mentee@demo.com`
- Password: `password`

**Admin Account**
- Email: `admin@demo.com`
- Password: `password`

## 📱 Responsive Design

The application is fully responsive and optimized for:
- 📱 Mobile devices (320px and above)
- 📊 Tablets (768px and above)
- 🖥️ Desktop screens (1024px and above)

## 🎨 Design Features

- **Color Scheme**: Professional blue primary with complementary accent colors
- **Typography**: Clean, readable sans-serif fonts
- **Layout**: Grid-based responsive design
- **Components**: Reusable, modular components
- **Icons**: Emoji and Unicode icons for visual appeal
- **Animations**: Smooth transitions and hover effects

## 🔄 State Management

Using React Context API for:
- **Authentication State**: Current user info, role, login status
- **User Preferences**: Theme, language (can be extended)
- **Global Notifications**: Error and success messages

```javascript
// AuthContext provides:
- user: Current user object
- loading: Loading state
- isAuthenticated: Boolean
- isAdmin: Boolean
- isMentee: Boolean
- login(): Login function
- logout(): Logout function
- register(): Registration function
```

## 📡 API Integration

The application is structured to work with a backend API. Currently, it uses mock data but can be easily connected to a real backend:

### API Endpoints Prepared

- `/api/auth/*` - Authentication endpoints
- `/api/mentors/*` - Mentor management
- `/api/mentees/*` - Mentee management
- `/api/sessions/*` - Session management
- `/api/matching/*` - Mentor-mentee matching
- `/api/progress/*` - Progress tracking
- `/api/dashboard/*` - Dashboard statistics

See `services/api.js` for detailed endpoint configuration.

## 🔐 Security Features

- Protected routes using ProtectedRoute component
- Role-based access control (RBAC)
- Token-based authentication ready
- Password validation on forms
- Form validation and error handling
- Secure localStorage usage for session persistence

## ✅ Form Validation

All forms include:
- Required field validation
- Email format validation
- Password strength checking
- Matching password confirmation
- Display of validation errors
- User-friendly error messages

## 🎯 Key Components Breakdown

### MentorCard
Displays mentor information with:
- Avatar and name
- Rating and reviews
- Expertise and skills
- Years of experience
- Hourly rate
- Action buttons (View Profile, Schedule)

### SessionCard
Shows session details including:
- Mentor and mentee names
- Topic and duration
- Date and time
- Meeting link
- Status badge
- Reschedule/cancel options

### ProtectedRoute
Ensures:
- User authentication check
- Role-based access validation
- Automatic redirect for unauthorized access
- Loading state display

## 📊 Dashboard Analytics

### Admin Dashboard Shows:
- Total mentors and mentees count
- Total and active sessions
- Platform rating
- Completed sessions count
- Key performance metrics

### Mentee Dashboard Displays:
- Session count statistics
- Upcoming sessions
- Completed sessions
- Overall progress percentage
- Quick action buttons

## 🚀 Deployment

The application is ready to deploy on:

### Vercel
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop 'build' folder to Netlify
```

### Render
- Connect GitHub repository
- Set build command: `npm run build`
- Set start command: `npm start`

## 📝 Environment Variables

Create a `.env` file in the project root:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

## 🐛 Known Limitations & Future Enhancements

### Current Limitations
- Uses mock data (real backend needed for production)
- No payment integration
- No video call functionality
- No real-time notifications

### Future Enhancements
- Video conferencing integration (Zoom, Meet)
- Payment gateway integration
- Real-time chat functionality
- Email notifications
- Mobile app (React Native)
- Advanced analytics
- AI-powered mentor matching
- Review and rating system

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support & Contact

For issues, questions, or suggestions:
- Email: support@mentorhub.com
- Create an issue in the GitHub repository
- Visit our documentation

## 🙏 Acknowledgments

- React team for the excellent framework
- Tailwind CSS for styling
- All contributors and users

---

**Made with ❤️ for mentorship and professional growth**

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
