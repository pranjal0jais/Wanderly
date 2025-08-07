# Quick Setup Guide

## 🚀 Quick Start

### 1. Backend Setup (Required First)
Make sure your Spring Boot backend is running on `http://localhost:8080` with:
- Google OAuth2 configured
- CORS enabled for `http://localhost:5173`
- All API endpoints implemented

### 2. Frontend Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### 3. Test the Application

1. Open `http://localhost:5173`
2. Click "Continue with Google"
3. Complete OAuth flow
4. Start planning trips!

## 🔧 Configuration

### Environment Variables (.env.local)
```env
VITE_API_URL=http://localhost:8080
VITE_USE_REAL_API=true
NODE_ENV=development
```

### Backend CORS Configuration
Add this to your Spring Boot application:

```java
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = true)
```

## 🐛 Common Issues

### "Network Error" or CORS Issues
- Ensure backend is running on port 8080
- Check CORS configuration in Spring Boot
- Verify `withCredentials: true` in API calls

### Authentication Not Working
- Check Google OAuth2 setup in backend
- Verify redirect URLs in Google Console
- Ensure session-based auth is configured

### API Calls Failing
- Check browser Network tab for failed requests
- Verify all backend endpoints are implemented
- Check backend logs for errors

## 📞 Need Help?

1. Check browser console for errors
2. Verify backend is accessible at `http://localhost:8080`
3. Test backend endpoints directly (Postman/curl)
4. Check backend logs for authentication issues

## 🎯 Next Steps

Once everything is working:
1. Test trip creation flow
2. Verify trip listing and deletion
3. Check responsive design on mobile
4. Test error handling scenarios
