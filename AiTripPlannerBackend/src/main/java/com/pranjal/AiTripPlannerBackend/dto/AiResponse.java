package com.pranjal.AiTripPlannerBackend.dto;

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
public class AiResponse {
    private Double estimatedBudget;
    private List<Day> days;
}
