package com.pranjal.AiTripPlannerBackend.service;

public interface EmailService {
    void sendSimpleMessage(String to, String subject, String text);
}
