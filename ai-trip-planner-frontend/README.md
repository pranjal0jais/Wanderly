# AI Trip Planner Frontend

A modern React-based frontend for the AI Trip Planner application, built with Vite, Bootstrap, and integrated with a Spring Boot backend.

## 🚀 Features

- **Google OAuth Authentication** - Secure login with Google accounts
- **AI-Powered Trip Planning** - Create personalized trip itineraries
- **Trip Management** - View, manage, and delete your trips
- **Responsive Design** - Works seamlessly on desktop and mobile
- **Real-time Updates** - Live trip data from backend API
- **Modern UI** - Clean, intuitive interface with Bootstrap components

## 🛠️ Tech Stack

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Bootstrap 5** - Responsive UI framework
- **React Bootstrap** - Bootstrap components for React
- **Axios** - HTTP client for API calls
- **React Hot Toast** - Beautiful toast notifications
- **Bootstrap Icons** - Comprehensive icon library

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Running Spring Boot backend (see backend repository)

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-trip-planner-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local`:
   ```env
   VITE_API_URL=http://localhost:8080
   VITE_USE_REAL_API=true
   NODE_ENV=development
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🔐 Authentication Setup

The frontend integrates with Google OAuth2 through your Spring Boot backend:

1. **Backend Configuration Required:**
   - Google OAuth2 client configured in Spring Boot
   - CORS enabled for frontend origin
   - Session-based authentication setup

2. **Login Flow:**
   - User clicks "Login with Google"
   - Redirects to `/oauth2/authorization/google`
   - Backend handles OAuth and redirects back
   - Frontend checks authentication status

## 📊 API Integration

The frontend connects to these backend endpoints:

- `POST /api/trips/generate` - Create new trip
- `GET /api/user/get-trips` - Get user's trips
- `DELETE /api/trips/delete/{tripId}` - Delete trip
- `GET /api/user/view-user` - Get user info
- `POST /api/user/save` - Save user after OAuth

## 🎨 Components Overview

### Core Components
- **App.jsx** - Main application component with routing logic
- **Navbar.jsx** - Navigation bar with user authentication
- **LoginPage.jsx** - Landing page with Google OAuth login
- **TripDashboard.jsx** - Main dashboard showing user's trips
- **TripPlanningForm.jsx** - Comprehensive trip creation form
- **TripDetails.jsx** - Detailed view of individual trips

### Context Providers
- **AuthContext.jsx** - Authentication state management
- **TripContext.jsx** - Trip data and operations management

### Services
- **api.js** - Axios configuration and API endpoints

## 🎯 Usage

1. **Login**: Click "Continue with Google" to authenticate
2. **Plan Trip**: Fill out the trip planning form with your preferences
3. **View Trips**: Browse your created trips on the dashboard
4. **Trip Details**: Click on any trip to see detailed itinerary
5. **Manage**: Delete trips you no longer need

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Project Structure
```
src/
├── components/          # React components
├── context/            # Context providers
├── services/           # API services
├── styles/             # Custom CSS
├── App.jsx             # Main app component
└── main.jsx            # Entry point
```

## 🚀 Deployment

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Configure production environment**
   Update `.env.local` with production API URL:
   ```env
   VITE_API_URL=https://your-backend-domain.com
   ```

3. **Deploy the `dist` folder** to your hosting service

## 🐛 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Ensure backend CORS is configured for frontend origin
   - Check that `withCredentials: true` is set in API calls

2. **Authentication Issues**
   - Verify Google OAuth2 setup in backend
   - Check that session-based auth is working
   - Ensure redirect URLs are correctly configured

3. **API Connection Issues**
   - Verify backend is running on correct port
   - Check `VITE_API_URL` in environment variables
   - Inspect network tab for failed requests

### Debug Mode
- Open browser developer tools
- Check Console for errors
- Monitor Network tab for API calls
- Verify localStorage/sessionStorage for user data

## 📝 Backend Requirements

Your Spring Boot backend should have:

- ✅ Google OAuth2 integration
- ✅ CORS configured for frontend origin
- ✅ Session-based authentication
- ✅ All required API endpoints implemented
- ✅ Proper error handling and responses
- ✅ Database configured (Firestore)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify backend is running and accessible
3. Check browser console for errors
4. Ensure all environment variables are set correctly

---

Built with ❤️ using React, Vite, and Bootstrap
