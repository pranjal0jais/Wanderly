package com.pranjal.AiTripPlannerBackend.controller;

import com.pranjal.AiTripPlannerBackend.dto.TripRequest;
import com.pranjal.AiTripPlannerBackend.service.TripService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.web.bind.annotation.*;

import java.util.concurrent.ExecutionException;


@RestController
@RequestMapping("/api/trips")
public class TripController {

    @Autowired
    private TripService tripService;
    @PostMapping("/generate")
    public String createTrip(@RequestBody TripRequest request,
                             @AuthenticationPrincipal OAuth2User principal) throws ExecutionException, InterruptedException {
        String email = principal != null ? principal.getAttribute("email") : "test@example.com";
        return tripService.saveTrip(request, email);
    }

    @DeleteMapping("/delete/{tripId}")
    public boolean deleteTrip(@PathVariable String tripId){
        return tripService.deleteTripById(tripId);
    }
}
