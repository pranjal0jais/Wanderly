package com.pranjal.AiTripPlannerBackend.config;

import com.google.auth.oauth2.GoogleCredentials;
import com.google.cloud.firestore.Firestore;
import com.google.firebase.FirebaseApp;
import com.google.firebase.FirebaseOptions;
import com.google.firebase.cloud.FirestoreClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.io.ClassPathResource;

import java.io.IOException;
import java.util.List;

@Configuration
public class FirebaseConfig {

    @Bean
    public Firestore firestore(){
        try {
            System.out.println("🔥 Initializing Firebase...");
            List<FirebaseApp> apps = FirebaseApp.getApps();
            
            if(apps.isEmpty()){
                System.out.println("📱 No Firebase apps found, initializing default app...");
                
                // Load the service account key from the file
                ClassPathResource resource = new ClassPathResource("./ai-trip-planner-c865a" +
                        "-firebase-adminsdk-fbsvc-64b5b1a6a4.json");
                GoogleCredentials credentials = GoogleCredentials.fromStream(resource.getInputStream());
                
                FirebaseOptions options = FirebaseOptions.builder()
                        .setCredentials(credentials)
                        .build();
                
                FirebaseApp.initializeApp(options);
                System.out.println("✅ Firebase initialized successfully with service account");
            } else {
                System.out.println("📱 Firebase app already exists: " + apps.get(0).getName());
            }
            
            Firestore firestore = FirestoreClient.getFirestore();
            System.out.println("🗄️ Firestore client created successfully");
            return firestore;
        } catch (IOException e) {
            System.err.println("❌ Error loading Firebase service account key: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Failed to load Firebase service account key", e);
        } catch (Exception e) {
            System.err.println("❌ Error initializing Firebase: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Failed to initialize Firebase", e);
        }
    }
}
