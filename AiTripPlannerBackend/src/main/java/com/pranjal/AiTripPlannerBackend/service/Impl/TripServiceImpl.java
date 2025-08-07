package com.pranjal.AiTripPlannerBackend.service.Impl;

import com.google.api.core.ApiFuture;
import com.google.cloud.Timestamp;
import com.google.cloud.firestore.*;
import com.pranjal.AiTripPlannerBackend.dto.AiResponse;
import com.pranjal.AiTripPlannerBackend.dto.TripRequest;
import com.pranjal.AiTripPlannerBackend.dto.TripResponse;
import com.pranjal.AiTripPlannerBackend.entity.Trip;
import com.pranjal.AiTripPlannerBackend.entity.User;
import com.pranjal.AiTripPlannerBackend.service.EmailService;
import com.pranjal.AiTripPlannerBackend.service.TripService;
import com.pranjal.AiTripPlannerBackend.service.UserService;
import com.pranjal.AiTripPlannerBackend.utility.AiService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.concurrent.ExecutionException;

@Service
public class TripServiceImpl implements TripService {

    @Autowired
    private Firestore firestore;

    @Autowired
    private UserService userService;

    @Autowired
    private AiService aiService;

    @Autowired
    private EmailService emailService;

    private CollectionReference getTripCollection(){
        return firestore.collection("trips");
    }

    @Override
    public String saveTrip(TripRequest request, String email) {

        try {
            User user = userService.getUserByEmail(email);
            if(user == null){
                throw new RuntimeException("User not found");
            }
            Trip newTrip = Trip.builder()
                    .userId(user.getUserId())
                    .destination(request.getDestination())
                    .startDate(request.getStartDate())
                    .endDate(request.getEndDate())
                    .totalNoOfDays(request.getTotalNoOfDays())
                    .noOfPeople(request.getNoOfPeople())
                    .typeOfTraveller(request.getTypeOfTraveller())
                    .travelStyle(request.getTravelStyle())
                    .activities(request.getActivities())
                    .foodPreferences(request.getFoodPreferences())
                    .budgetRange(request.getBudgetRange())
                    .accommodationType(request.getAccommodationType())
                    .mustVisitPlaces(request.getMustVisitPlaces())
                    .avoid(request.getAvoid())
                    .createdAt(Timestamp.now())
                    .build();

            AiResponse aiResponse = aiService.fetchApiResponse(aiService.generatePrompt(request));

            newTrip.setEstimatedBudget(aiResponse.getEstimatedBudget());
            newTrip.setDays(aiResponse.getDays());

            String tripId = getTripCollection().add(newTrip).get().getId();

            emailService.sendSimpleMessage(user.getEmail(),
                    "Your Trip Plan is Ready," + user.getName() + "! 🗺️",
                    "Hi " + user.getName() +",\n" +
                            "\n" +
                            "Your AI-generated trip plan is ready! ✨\n" +
                            "\n" +
                            "Here are the details of your trip:\n" +
                            "📍 Destination: " + request.getDestination() + "  \n" +
                            "📆 Dates: " + request.getStartDate() + " to "+ request.getEndDate() +  "\n" +
                            "👥 Travelers: " + request.getNoOfPeople() + "  \n" +
                            "💼 Style: " + request.getTravelStyle() + "  \n" +
                            "\n" +
                            "You can now view, edit, or download your full itinerary from your dashboard.\n" +
                            "We hope this journey becomes one of your best yet. Let us know if you'd like to regenerate or customize any part of your trip!\n" +
                            "\n" +
                            "Safe travels,  \n" +
                            "— The Wanderly Team 🌐" +
                            "\n" +
                            "Need help? Contact us at support@yourdomain.com");

            return tripId;

        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }

    @Override
    public List<TripResponse> getAllTripsByUserEmail(String email) {
        try {
            User user = userService.getUserByEmail(email);
            if(user == null){
                throw new RuntimeException("User not found");
            }
            ApiFuture<QuerySnapshot> future =
                    getTripCollection().whereEqualTo("userId", user.getUserId()).get();
            QuerySnapshot querySnapshot = future.get();
            
            return querySnapshot.getDocuments().stream()
                    .map(document -> {
                        TripResponse tripResponse = document.toObject(TripResponse.class);
                        tripResponse.setTripId(document.getId()); // Set the document ID as tripId
                        return tripResponse;
                    })
                    .toList();
        } catch (Exception e) {
            throw new RuntimeException("Error fetching trips for user: " + email, e);
        }
    }

    @Override
    public boolean deleteTripById(String tripId) {
        try {
            ApiFuture<WriteResult> future = getTripCollection().document(tripId).delete();
            future.get();
            return true;
        } catch (Exception e) {
            throw new RuntimeException("Error deleting trip: " + tripId, e);
        }
    }

    @Override
    public TripResponse getTripById(String tripId) throws ExecutionException, InterruptedException {
        ApiFuture<DocumentSnapshot> future = getTripCollection().document(tripId).get();
        DocumentSnapshot document = future.get();
        if(document.exists()){
            TripResponse tripResponse = document.toObject(TripResponse.class);
            tripResponse.setTripId(document.getId());
            return tripResponse;
        }
        return null;
    }

}