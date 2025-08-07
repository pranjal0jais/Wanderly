package com.pranjal.AiTripPlannerBackend.controller;

import com.pranjal.AiTripPlannerBackend.dto.TripResponse;
import com.pranjal.AiTripPlannerBackend.entity.User;
import com.pranjal.AiTripPlannerBackend.service.TripService;
import com.pranjal.AiTripPlannerBackend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.concurrent.ExecutionException;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private TripService tripService;
    @PostMapping("/save")
    public String saveUser(@RequestBody User user){
        try {
            return userService.addUser(user);
        } catch (ExecutionException e) {
            throw new RuntimeException(e);
        } catch (InterruptedException e) {
            throw new RuntimeException(e);
        }
    }

    @GetMapping("/view-user")
    public User getUser(@AuthenticationPrincipal OAuth2User principal){
        System.out.println("\n" + "=".repeat(50));
        System.out.println("👁️ GET USER DETAILS REQUEST");
        System.out.println("=".repeat(50));
        
        try {
            String email = principal != null ? principal.getAttribute("email") : "test@example.com";
            String name = principal != null ? principal.getAttribute("name") : "Test User";
            
            System.out.println("👤 Authenticated User: " + name);
            System.out.println("📧 Email: " + email);
            System.out.println("🕐 Request Time: " + java.time.LocalDateTime.now());
            System.out.println("🔍 Fetching user details from database...");
            
            User user = userService.getUserByEmail(email);
            
            if (user != null) {
                System.out.println("✅ SUCCESS: User found in database");
                System.out.println("🆔 User ID: " + user.getUserId());
                System.out.println("👤 Name: " + user.getName());
                System.out.println("📧 Email: " + user.getEmail());
                System.out.println("🖼️ Profile Picture: " + (user.getProfilePic() != null ? "Available" : "Not set"));
                System.out.println("=".repeat(50) + "\n");
                return user;
            } else {
                System.out.println("❌ User not found in database for email: " + email);
                System.out.println("🔄 Creating user from OAuth2 data...");
                
                // Create user object from OAuth2 data if not found in database
                User newUser = User.builder()
                        .email(email)
                        .name(name)
                        .profilePic(principal.getAttribute("picture"))
                        .build();
                
                System.out.println("✅ Returning OAuth2 user data");
                System.out.println("=".repeat(50) + "\n");
                return newUser;
            }
            
        } catch (Exception e) {
            System.err.println("❌ ERROR FETCHING USER DETAILS");
            System.err.println("🔧 Error Type: " + e.getClass().getSimpleName());
            System.err.println("📋 Error Message: " + e.getMessage());
            System.err.println("🕐 Error Time: " + java.time.LocalDateTime.now());
            System.err.println("=".repeat(50));
            e.printStackTrace();
            
            // Return basic user info from OAuth2 as fallback
            return User.builder()
                    .email(principal != null ? principal.getAttribute("email") : "unknown@example.com")
                    .name(principal != null ? principal.getAttribute("name") : "Unknown User")
                    .profilePic(principal != null ? principal.getAttribute("picture") : null)
                    .build();
        }
    }

    @GetMapping("/get-trips")
    public List<TripResponse> getAllTrips(@AuthenticationPrincipal OAuth2User principal){
        String email = principal != null ? principal.getAttribute("email") : "test@example.com";
        return tripService.getAllTripsByUserEmail(email);
    }
}
