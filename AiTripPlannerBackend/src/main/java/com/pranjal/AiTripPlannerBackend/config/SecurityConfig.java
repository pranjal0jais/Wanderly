package com.pranjal.AiTripPlannerBackend.config;

import com.google.cloud.Timestamp;
import com.pranjal.AiTripPlannerBackend.entity.User;
import com.pranjal.AiTripPlannerBackend.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;


@EnableWebSecurity
@Configuration
public class SecurityConfig {

    @Autowired
    private UserService userService;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http.csrf(csrf -> csrf.disable());
        http.cors(Customizer.withDefaults());
        http.authorizeHttpRequests((authorize) -> authorize
                .requestMatchers("/**").authenticated())
                .oauth2Login(oauth->oauth
                        .successHandler((req, res, auth)->{
                            try {
                                OAuth2User user = (OAuth2User) auth.getPrincipal();
                                String email = user.getAttribute("email");
                                String name = user.getAttribute("name");
                                String profilePic = user.getAttribute("picture");

                                System.out.println("=== OAuth2 Login Successful ===");
                                System.out.println("Email: " + email);
                                System.out.println("Name: " + name);
                                System.out.println("Profile Picture: " + profilePic);
                                System.out.println("===============================");

                                // Check if user already exists
                                System.out.println("Checking if user exists...");
                                boolean exists = userService.userExists(email);
                                System.out.println("User exists: " + exists);

                                if (!exists) {
                                    // User doesn't exist, create new user
                                    System.out.println("Creating new user...");
                                    User userObj = User.builder()
                                            .email(email)
                                            .name(name)
                                            .profilePic(profilePic)
                                            .createdAt(Timestamp.now())
                                            .build();

                                    String newUserId = userService.addUser(userObj);
                                    System.out.println("✅ New user registered successfully with ID: " + newUserId);
                                } else {
                                    System.out.println("ℹ️ User already exists: " + email);
                                }

                                // Print user credentials
                                System.out.println("=== Final User Credentials ===");
                                System.out.println("Email: " + email);
                                System.out.println("Name: " + name);
                                System.out.println("Profile Picture: " + profilePic);
                                System.out.println("==============================");

                                res.sendRedirect("http://localhost:5173/");

                            } catch (Exception e) {
                                System.err.println("❌ Error in OAuth2 success handler: " + e.getMessage());
                                e.printStackTrace();
                                try {
                                    res.sendRedirect("/error");
                                } catch (Exception redirectError) {
                                    System.err.println("Failed to redirect to error page: " + redirectError.getMessage());
                                }
                            }
                        }));
        return http.build();
    }

    @Bean
    public WebMvcConfigurer corsConfigurer() {
        return new WebMvcConfigurer() {
            @Override
            public void addCorsMappings(CorsRegistry registry) {
                registry.addMapping("/**")
                        .allowedOrigins("http://localhost:5173") // frontend origin
                        .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                        .allowedHeaders("*")
                        .allowCredentials(true);
            }
        };
    }

}
