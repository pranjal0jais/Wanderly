package com.pranjal.AiTripPlannerBackend.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.google.cloud.firestore.annotation.DocumentId;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@JsonIgnoreProperties(ignoreUnknown = true)
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Activity {
    @DocumentId
    private String activityId;

    private String time;
    private String title;
    private String description;
    private String location;
    private String duration;
    private String cost;
    private String travelInfo;
}
