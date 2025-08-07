package com.pranjal.AiTripPlannerBackend.service;

import com.pranjal.AiTripPlannerBackend.entity.User;

import java.util.concurrent.ExecutionException;

public interface UserService {
    String addUser(User user) throws ExecutionException, InterruptedException;
    boolean userExists(String email) throws ExecutionException, InterruptedException;
    User getUserByEmail(String email) throws ExecutionException, InterruptedException;
}
