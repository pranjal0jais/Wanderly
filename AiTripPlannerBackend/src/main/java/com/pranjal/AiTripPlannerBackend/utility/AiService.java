package com.pranjal.AiTripPlannerBackend.utility;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.google.gson.JsonObject;
import com.pranjal.AiTripPlannerBackend.dto.AiResponse;
import com.pranjal.AiTripPlannerBackend.dto.TripRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.Map;

@Service
public class AiService {
    @Value("${gemini.api.url}")
    private String geminiUrl;

    @Value("${gemini.api.key}")
    private String geminiKey;

    private final WebClient webClient;

    public AiService(WebClient.Builder webClient) {
        this.webClient = webClient.build();
    }

    public String generatePrompt(TripRequest tripRequest) {
        StringBuilder prompt = new StringBuilder();
        
        prompt.append("Create a detailed travel itinerary based on the following requirements. ");
        prompt.append("Respond with a JSON object that matches this exact structure:\n\n");
        
        prompt.append("{\n");
        prompt.append("  \"estimatedBudget\": \"total estimated cost for the trip in Rupees(Give " +
                "Give a Double value not String" +
                ")\",\n");
        prompt.append("  \"days\": [\n");
        prompt.append("    {\n");
        prompt.append("      \"day\": \"Day 1\",\n");
        prompt.append("      \"date\": \"YYYY-MM-DD\",\n");
        prompt.append("      \"accommodation\": \"hotel/place to stay\",\n");
        prompt.append("      \"note\": \"any special notes for the day\",\n");
        prompt.append("      \"activities\": [\n");
        prompt.append("        {\n");
        prompt.append("          \"time\": \"HH:MM AM/PM\",\n");
        prompt.append("          \"title\": \"activity name\",\n");
        prompt.append("          \"description\": \"detailed description\",\n");
        prompt.append("          \"location\": \"specific location\",\n");
        prompt.append("          \"duration\": \"duration in hours\",\n");
        prompt.append("          \"cost\": \"estimated cost\",\n");
        prompt.append("          \"travelInfo\": \"how to get there\"\n");
        prompt.append("        }\n");
        prompt.append("      ]\n");
        prompt.append("    }\n");
        prompt.append("  ]\n");
        prompt.append("}\n\n");
        
        prompt.append("Trip Details:\n");
        prompt.append("- Destination: ").append(tripRequest.getDestination()).append("\n");
        prompt.append("- Start Date: ").append(tripRequest.getStartDate()).append("\n");
        prompt.append("- End Date: ").append(tripRequest.getEndDate()).append("\n");
        prompt.append("- Total Days: ").append(tripRequest.getTotalNoOfDays()).append("\n");
        prompt.append("- Number of People: ").append(tripRequest.getNoOfPeople()).append("\n");
        prompt.append("- Type of Traveller: ").append(tripRequest.getTypeOfTraveller()).append("\n");
        prompt.append("- Travel Style: ").append(tripRequest.getTravelStyle()).append("\n");
        
        if (tripRequest.getActivities() != null && !tripRequest.getActivities().isEmpty()) {
            prompt.append("- Preferred Activities: ").append(String.join(", ", tripRequest.getActivities())).append("\n");
        }
        
        if (tripRequest.getFoodPreferences() != null && !tripRequest.getFoodPreferences().isEmpty()) {
            prompt.append("- Food Preferences: ").append(tripRequest.getFoodPreferences()).append("\n");
        }
        
        prompt.append("- Budget Range: ").append(tripRequest.getBudgetRange()).append("\n");
        prompt.append("- Accommodation Type: ").append(tripRequest.getAccommodationType()).append("\n");
        
        if (tripRequest.getMustVisitPlaces() != null && !tripRequest.getMustVisitPlaces().isEmpty()) {
            prompt.append("- Must Visit Places: ").append(tripRequest.getMustVisitPlaces()).append("\n");
        }
        
        if (tripRequest.getAvoid() != null && !tripRequest.getAvoid().isEmpty()) {
            prompt.append("- Things to Avoid: ").append(tripRequest.getAvoid()).append("\n");
        }
        
        prompt.append("\nPlease create a comprehensive day-by-day itinerary that includes:\n");
        prompt.append("1. Detailed timeline for each day\n");
        prompt.append("2. Specific activities with locations and descriptions\n");
        prompt.append("3. Realistic travel times and costs\n");
        prompt.append("4. Accommodation recommendations\n");
        prompt.append("5. Total estimated budget breakdown\n");
        prompt.append("6. Consider the traveler type and preferences mentioned\n\n");
        prompt.append("IMPORTANT: Respond ONLY with the JSON object, no additional text or formatting.");
        
        return prompt.toString();
    }

    public AiResponse fetchApiResponse(String prompt) throws JsonProcessingException {
        Map<String, Object> requestBody = Map.of("contents", new Object[]{
                Map.of("parts", new Object[]{
                        Map.of("text", prompt)
                })
        });

        String response = webClient.post()
                .uri(geminiUrl+geminiKey)
                .header("Content-Type","application/json")
                .bodyValue(requestBody)
                .retrieve()
                .bodyToMono(String.class)
                .block();

        ObjectMapper objectMapper = new ObjectMapper();
        JsonNode jsonNode = objectMapper.readTree(response);
        String mainJsonString = jsonNode
                .path("candidates").get(0)
                .path("content")
                .path("parts").get(0)
                .path("text").asText();
        System.out.println(cleanJsonResponse(mainJsonString));
        return objectMapper.readValue(cleanJsonResponse(mainJsonString), AiResponse.class);
    }


    private String cleanJsonResponse(String response){
        return response
                .replaceFirst("(?s)```json\\s*", "")
                .replaceFirst("(?s)```\\s*$", "")
                .trim();
    }
}
