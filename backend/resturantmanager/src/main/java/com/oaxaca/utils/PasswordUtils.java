package com.oaxaca.utils;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

/**
 * Utility class for hashing and verifying passwords using BCrypt hashing algorithm.
 * Provides methods to hash a plain password and check if a given plain password matches
 * a hashed password.
 */
public class PasswordUtils {

    private static final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    /**
     * Hashes the provided plain password using BCrypt hashing algorithm.
     *
     * @param plainPassword the plain password to be hashed
     * @return the hashed password as a String
     */
    public static String hashPassword(String plainPassword) {
        return passwordEncoder.encode(plainPassword);
    }

    /**
     * Checks if the provided plain password matches the hashed password.
     *
     * @param plainPassword the plain password to be checked
     * @param hashedPassword the hashed password to compare against
     * @return true if the plain password matches the hashed password, false otherwise
     */
    public static boolean checkPassword(String plainPassword, String hashedPassword) {
        return passwordEncoder.matches(plainPassword, hashedPassword);
    }
}