package com.pranjal.AiTripPlannerBackend.service;

import com.pranjal.AiTripPlannerBackend.dto.TripRequest;
import com.pranjal.AiTripPlannerBackend.dto.TripResponse;

import java.util.List;
import java.util.concurrent.ExecutionException;

public interface TripService {
    String saveTrip(TripRequest request, String email);

    List<TripResponse> getAllTripsByUserEmail(String userId);

    boolean deleteTripById(String tripId);

    TripResponse getTripById(String tripId) throws ExecutionException, InterruptedException;
}
