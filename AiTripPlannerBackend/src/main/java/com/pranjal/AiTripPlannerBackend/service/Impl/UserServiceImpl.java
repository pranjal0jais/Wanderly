package com.pranjal.AiTripPlannerBackend.service.Impl;

import com.google.api.core.ApiFuture;
import com.google.cloud.firestore.DocumentReference;
import com.google.cloud.firestore.Firestore;
import com.google.cloud.firestore.QueryDocumentSnapshot;
import com.google.cloud.firestore.QuerySnapshot;
import com.pranjal.AiTripPlannerBackend.entity.User;
import com.pranjal.AiTripPlannerBackend.service.EmailService;
import com.pranjal.AiTripPlannerBackend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.concurrent.ExecutionException;

@Service
public class UserServiceImpl implements UserService {
    @Autowired
    private Firestore firestore;

    @Autowired
    private EmailService emailService;

    @Override
    public String addUser(User user) throws ExecutionException, InterruptedException {
        System.out.println("🔥 Attempting to add user to Firestore: " + user.getEmail());
        try {
            ApiFuture<DocumentReference> newUser = firestore.collection("users").add(user);
            DocumentReference documentReference = newUser.get();
            String documentId = documentReference.getId();
            System.out.println("✅ Successfully added user to Firestore with ID: " + documentId);
            emailService.sendSimpleMessage(user.getEmail(),
                    "Welcome to Wanderly," + user.getName() + "! Your Journey Begins Here 🌍",
                    "Hi " + user.getName() + ",\n" +
                            "\n" +
                            "Welcome aboard! 🎉" +
                            "\n" +
                            "Thank you for registering with Wanderly — your personal AI-powered trip planner. We’re excited to help you explore the world with smarter, faster, and more personalized travel planning.\n" +
                            "\n" +
                            "Here’s what you can do next:\n" +
                            "✨ Start building your dream trip itinerary  \n" +
                            "✈️ Get activity suggestions tailored just for you  \n" +
                            "📄 Download your day-by-day trip plan anytime  \n" +
                            "\n" +
                            "You’re all set to begin. Log in now and let Wanderly craft your perfect adventure!\n" +
                            "Happy travels,  \n" +
                            "— The Wanderly Team 🌐" +
                            "\n" +
                            "Need help? Reach out to us at support@yourdomain.com");
            return documentId;
        } catch (Exception e) {
            System.err.println("❌ Error adding user to Firestore: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    @Override
    public boolean userExists(String email) throws ExecutionException, InterruptedException {
        System.out.println("🔍 Checking if user exists with email: " + email);
        try {
            ApiFuture<QuerySnapshot> query = firestore.collection("users")
                    .whereEqualTo("email", email)
                    .get();
            QuerySnapshot querySnapshot = query.get();
            boolean exists = !querySnapshot.isEmpty();
            System.out.println("👤 User exists check result: " + exists + " for email: " + email);
            return exists;
        } catch (Exception e) {
            System.err.println("❌ Error checking if user exists: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    @Override
    public User getUserByEmail(String email) throws ExecutionException, InterruptedException {
        if(!userExists(email)){
            System.out.println("User with email "+email+" does not exist");
            return null;
        }

        ApiFuture<QuerySnapshot> query = firestore.collection("users")
                .whereEqualTo("email", email)
                .get();
        QuerySnapshot querySnapshot = query.get();
        
        if (!querySnapshot.isEmpty()) {
            QueryDocumentSnapshot document = querySnapshot.getDocuments().get(0);
            return document.toObject(User.class);
        }
        return null;
    }


}
