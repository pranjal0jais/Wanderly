package com.pranjal.AiTripPlannerBackend.entity;

import com.google.cloud.firestore.annotation.DocumentId;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Day {
    @DocumentId
    private String dayId;

    private String day;
    private String date;
    private String accommodation;
    private String note;

    private List<Activity> activities;
}
