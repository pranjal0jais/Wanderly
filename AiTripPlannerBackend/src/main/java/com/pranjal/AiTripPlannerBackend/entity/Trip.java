package com.pranjal.AiTripPlannerBackend.entity;

import com.google.cloud.Timestamp;
import com.google.cloud.firestore.annotation.DocumentId;
import com.google.cloud.firestore.annotation.ServerTimestamp;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.checkerframework.checker.units.qual.Time;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Trip {
    @DocumentId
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
