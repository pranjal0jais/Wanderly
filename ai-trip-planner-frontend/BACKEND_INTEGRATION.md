# Backend Integration Guide

This document explains how the frontend has been integrated with your Spring Boot backend API.

## 🔧 Integration Overview

The frontend has been updated to work with your backend API endpoints:

### API Endpoints Integrated:
- `POST /api/trips/generate` - Create new trip
- `GET /api/user/get-trips` - Get user's trips
- `DELETE /api/trips/delete/{tripId}` - Delete trip
- `GET /api/user/view-user` - Get user info
- `POST /api/user/save` - Save user after OAuth

## 🚀 Quick Start

### 1. Environment Setup

Copy the environment file and configure it:
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
# Set your backend URL
REACT_APP_API_URL=http://localhost:8080

# Enable real API (set to false for mock data during development)
REACT_APP_USE_REAL_API=true
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Application

```bash
npm start
```

## 🔐 Authentication Flow

The frontend now integrates with your Google OAuth2 setup:

1. **Login**: User clicks "Login with Google" → Redirects to `/oauth2/authorization/google`
2. **Callback**: After successful OAuth, backend should redirect to frontend
3. **User Save**: Frontend calls `/api/user/save` to store user in your database
4. **Session**: Uses cookies/sessions for authentication (no manual token handling)

### Backend Requirements:

Your Spring Boot app should:
- Handle OAuth2 redirect after successful login
- Set up CORS to allow frontend origin
- Use session-based authentication (cookies)

Example CORS configuration:
```java
@CrossOrigin(origins = "http://localhost:3000", allowCredentials = true)
```

## 📊 Data Flow

### Trip Creation:
1. User fills form → Frontend validates
2. Creates `TripRequest` DTO matching your backend
3. Calls `POST /api/trips/generate`
4. Backend returns `tripId` string
5. Frontend refreshes trip list

### Trip Management:
1. On home page load → Calls `GET /api/user/get-trips`
2. Displays trips with delete option
3. Delete calls `DELETE /api/trips/delete/{tripId}`

## 🎨 New Components

### 1. **TripContext** (`src/context/TripContext.jsx`)
- Manages trip state globally
- Handles API calls for trip operations
- Provides loading states and error handling

### 2. **Updated AuthContext** (`src/context/AuthContext.jsx`)
- Integrates with backend OAuth
- Handles login/logout flow
- Manages user session

### 3. **Updated TripPlanningForm** (`src/components/TripPlanningForm.jsx`)
- Form fields match your backend DTOs exactly
- Submits to `/api/trips/generate`
- Shows loading states during submission

### 4. **Updated AuthenticatedHome** (`src/components/AuthenticatedHome.jsx`)
- Displays real trips from backend
- Shows trip details (destination, dates, budget, etc.)
- Handles trip deletion

### 5. **TripDetails** (`src/components/TripDetails.jsx`)
- Detailed view of individual trips
- Shows daily itinerary if available
- Displays all trip information

## 🔄 Development vs Production

### Development Mode (Mock API):
```env
REACT_APP_USE_REAL_API=false
```
- Uses mock data for development
- No backend required
- Good for UI development

### Production Mode (Real API):
```env
REACT_APP_USE_REAL_API=true
```
- Connects to your Spring Boot backend
- Requires backend to be running
- Full OAuth integration

## 🐛 Troubleshooting

### Common Issues:

1. **CORS Errors**:
   - Add frontend URL to CORS configuration
   - Enable credentials: `allowCredentials = true`

2. **Authentication Issues**:
   - Check OAuth2 redirect URLs
   - Verify session configuration
   - Ensure cookies are being set

3. **API Errors**:
   - Check backend URL in `.env.local`
   - Verify backend is running on correct port
   - Check network tab for API call details

### Debug Mode:
- Open browser dev tools
- Check Console for errors
- Check Network tab for API calls
- Verify localStorage for user data

## 📝 Backend Checklist

Ensure your Spring Boot backend has:

- [ ] CORS configured for frontend origin
- [ ] OAuth2 Google integration working
- [ ] All API endpoints implemented:
  - [ ] `POST /api/trips/generate`
  - [ ] `GET /api/user/get-trips`
  - [ ] `DELETE /api/trips/delete/{tripId}`
  - [ ] `GET /api/user/view-user`
  - [ ] `POST /api/user/save`
- [ ] Session-based authentication
- [ ] Proper error handling and responses
- [ ] Database configured (Firestore)

## 🎯 Next Steps

1. **Test Integration**: Start both frontend and backend, test the flow
2. **OAuth Setup**: Configure Google OAuth redirect URLs
3. **Error Handling**: Test error scenarios and edge cases
4. **Production Deploy**: Configure production URLs and settings

## 📞 Support

If you encounter issues:
1. Check the browser console for errors
2. Verify API calls in Network tab
3. Ensure backend is running and accessible
4. Check CORS and authentication configuration

The integration is designed to be robust with proper error handling, loading states, and fallback to mock data during development.
