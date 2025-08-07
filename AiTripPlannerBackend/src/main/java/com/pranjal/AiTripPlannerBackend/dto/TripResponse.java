package com.pranjal.AiTripPlannerBackend.dto;

import com.google.cloud.Timestamp;
import com.pranjal.AiTripPlannerBackend.entity.Day;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TripResponse {
    private String tripId;
    private String userId;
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
    private Double estimatedBudget;
    private List<Day> days;
    private Timestamp createdAt;
}
