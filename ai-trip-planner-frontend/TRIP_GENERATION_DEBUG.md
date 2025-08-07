# Trip Generation Debugging Guide

## 🚨 "Generate Trip is Not Working" - Debug Steps

### Step 1: Check Browser Console
1. Open browser developer tools (F12)
2. Go to Console tab
3. Try to create a trip
4. Look for error messages

### Step 2: Use Debug Tools
1. Go to Dashboard
2. Click "Debug" button (or "Show Debug Tools" on mobile)
3. Click "Test Trip Generation"
4. Check the results

### Step 3: Check Network Tab
1. Open browser developer tools (F12)
2. Go to Network tab
3. Try to create a trip
4. Look for the `/api/trips/generate` request
5. Check if it's:
   - ✅ Sent successfully (status 200)
   - ❌ Failed (status 4xx/5xx)
   - ❌ Not sent at all (CORS/network issue)

## 🔍 Common Issues & Solutions

### Issue 1: CORS Error
**Symptoms:**
- Network error in console
- "CORS policy" error message
- Request not reaching backend

**Solution:**
```java
// Add to your Spring Boot backend
@Configuration
public class CorsConfig {
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList("http://localhost:5173"));
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        configuration.setAllowedHeaders(Arrays.asList("*"));
        configuration.setAllowCredentials(true);
        
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration);
        return source;
    }
}
```

### Issue 2: Authentication Error
**Symptoms:**
- 401 Unauthorized error
- 403 Forbidden error
- "Authentication required" message

**Solution:**
1. Make sure you're logged in
2. Check if session cookies are being sent
3. Verify OAuth2 is working in backend

### Issue 3: Backend Not Running
**Symptoms:**
- "Network Error" in console
- Connection refused
- Cannot reach backend

**Solution:**
1. Start your Spring Boot backend: `mvn spring-boot:run`
2. Verify it's running on `http://localhost:8080`
3. Test backend directly: `curl http://localhost:8080/api/user/view-user`

### Issue 4: Invalid Request Data
**Symptoms:**
- 400 Bad Request error
- Validation errors in backend logs
- "Invalid trip request" message

**Solution:**
Check that form data matches your backend DTO:
```java
// Your TripRequest DTO fields
private String destination;
private String startDate;
private String endDate;
private String totalNoOfDays;
private Integer noOfPeople;
private String typeOfTraveller;
private String travelStyle;
private List<String> activities;
private String foodPreferences;
private String budgetRange;
private String accommodationType;
private String mustVisitPlaces;
private String avoid;
```

### Issue 5: Backend Processing Error
**Symptoms:**
- 500 Internal Server Error
- Backend logs show exceptions
- "Server error" message

**Solution:**
1. Check backend logs for stack traces
2. Verify database connection (Firestore)
3. Check if AI service is working
4. Ensure all required services are configured

## 🧪 Manual Testing

### Test 1: Direct API Call
```bash
curl -X POST http://localhost:8080/api/trips/generate \
  -H "Content-Type: application/json" \
  -d '{
    "destination": "Mumbai",
    "startDate": "2024-12-25",
    "endDate": "2024-12-27",
    "totalNoOfDays": "3",
    "noOfPeople": 2,
    "typeOfTraveller": "Couple",
    "travelStyle": "Mid-range",
    "activities": ["Sightseeing"],
    "foodPreferences": "Vegetarian",
    "budgetRange": "25,000 - 50,000",
    "accommodationType": "Hotel",
    "mustVisitPlaces": "Gateway of India",
    "avoid": ""
  }'
```

### Test 2: Check Authentication
```bash
curl -X GET http://localhost:8080/api/user/view-user \
  -H "Cookie: JSESSIONID=your-session-id"
```

## 📋 Debugging Checklist

### Frontend Checks:
- [ ] Browser console shows no CORS errors
- [ ] Network tab shows request being sent
- [ ] User is authenticated (logged in)
- [ ] Form validation passes
- [ ] All required fields are filled

### Backend Checks:
- [ ] Spring Boot application is running
- [ ] Port 8080 is accessible
- [ ] CORS is configured correctly
- [ ] OAuth2 authentication is working
- [ ] Database (Firestore) is connected
- [ ] All dependencies are installed

### Request/Response Checks:
- [ ] Request payload matches TripRequest DTO
- [ ] Content-Type is application/json
- [ ] Session cookies are included
- [ ] Response returns trip ID string
- [ ] No validation errors in backend

## 🔧 Enhanced Logging

The frontend now includes detailed logging. Check console for:

```
🚀 Creating trip with request: {...}
✅ Trip creation response: {...}
✅ Trip created with ID: abc123
🔄 Reloading trips...
```

If you see errors, they'll be logged with specific details:
```
❌ Server error: 500 Internal Server Error
❌ Network error: Request failed
❌ Authentication required: 401 Unauthorized
```

## 🆘 Still Not Working?

1. **Use the Debug Tool** on the dashboard
2. **Check both frontend and backend logs**
3. **Test with curl** to isolate frontend vs backend issues
4. **Verify all environment variables** are set correctly
5. **Restart both frontend and backend** applications

## 📞 Quick Fixes

### Quick Fix 1: Restart Everything
```bash
# Backend
mvn spring-boot:run

# Frontend
npm run dev
```

### Quick Fix 2: Clear Browser Data
1. Open developer tools
2. Right-click refresh button
3. Select "Empty Cache and Hard Reload"

### Quick Fix 3: Check Environment
```bash
# Check if backend is running
curl http://localhost:8080/actuator/health

# Check frontend environment
echo $VITE_API_URL
```

The debug tools and enhanced logging should help you identify exactly where the issue is occurring!
