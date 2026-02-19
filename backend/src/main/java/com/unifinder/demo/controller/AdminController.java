package com.unifinder.demo.controller;

import com.unifinder.demo.entity.University;
import com.unifinder.demo.entity.User;
import com.unifinder.demo.service.FavoriteService;
import com.unifinder.demo.service.UniversityCache;
import com.unifinder.demo.service.UniversityService;
import com.unifinder.demo.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.unifinder.demo.entity.Role;
import com.unifinder.demo.repository.FavoriteRepository;
import jakarta.transaction.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserService userService;
    private final UniversityService universityService;
    private final FavoriteService favoriteService;
    private final UniversityCache universityCache;
    private final FavoriteRepository favoriteRepository;

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(Map.of(
                "totalUniversities", universityService.getCount(),
                "totalUsers", userService.getUserCount(),
                "totalFavorites", favoriteService.getTotalFavoritesCount()
        ));
    }

    @GetMapping("/users")
    public ResponseEntity<List<User>> getUsers() {
        return ResponseEntity.ok(userService.getAllUsers());
    }

    @GetMapping("/analytics")
    public ResponseEntity<Map<String, Object>> getAnalytics() {
        List<University> all = universityCache.getAll();

        // Distribution by type
        Map<String, Long> byType = all.stream()
                .filter(u -> u.getType() != null)
                .collect(Collectors.groupingBy(University::getType, Collectors.counting()));

        // Top 10 states by count
        Map<String, Long> byState = all.stream()
                .filter(u -> u.getState() != null)
                .collect(Collectors.groupingBy(University::getState, Collectors.counting()));
        List<Map<String, Object>> topStates = byState.entrySet().stream()
                .sorted(Map.Entry.<String, Long>comparingByValue().reversed())
                .limit(10)
                .map(e -> Map.<String, Object>of("state", e.getKey(), "count", e.getValue()))
                .toList();

        // Average tuition by type
        Map<String, Double> avgTuitionByType = all.stream()
                .filter(u -> u.getType() != null && u.getTuitionOutState() != null)
                .collect(Collectors.groupingBy(University::getType,
                        Collectors.averagingInt(University::getTuitionOutState)));

        // Acceptance rate distribution (buckets)
        long verySelective = all.stream().filter(u -> u.getAcceptanceRate() != null && u.getAcceptanceRate() < 0.1).count();
        long selective = all.stream().filter(u -> u.getAcceptanceRate() != null && u.getAcceptanceRate() >= 0.1 && u.getAcceptanceRate() < 0.3).count();
        long moderate = all.stream().filter(u -> u.getAcceptanceRate() != null && u.getAcceptanceRate() >= 0.3 && u.getAcceptanceRate() < 0.6).count();
        long open = all.stream().filter(u -> u.getAcceptanceRate() != null && u.getAcceptanceRate() >= 0.6).count();
        List<Map<String, Object>> acceptanceBuckets = List.of(
                Map.of("label", "<10%", "count", verySelective),
                Map.of("label", "10-30%", "count", selective),
                Map.of("label", "30-60%", "count", moderate),
                Map.of("label", ">60%", "count", open)
        );

        // Tuition distribution (buckets)
        long under10k = all.stream().filter(u -> u.getTuitionOutState() != null && u.getTuitionOutState() < 10000).count();
        long t10to25 = all.stream().filter(u -> u.getTuitionOutState() != null && u.getTuitionOutState() >= 10000 && u.getTuitionOutState() < 25000).count();
        long t25to50 = all.stream().filter(u -> u.getTuitionOutState() != null && u.getTuitionOutState() >= 25000 && u.getTuitionOutState() < 50000).count();
        long over50k = all.stream().filter(u -> u.getTuitionOutState() != null && u.getTuitionOutState() >= 50000).count();
        List<Map<String, Object>> tuitionBuckets = List.of(
                Map.of("label", "<$10k", "count", under10k),
                Map.of("label", "$10-25k", "count", t10to25),
                Map.of("label", "$25-50k", "count", t25to50),
                Map.of("label", ">$50k", "count", over50k)
        );

        return ResponseEntity.ok(Map.of(
                "byType", byType,
                "topStates", topStates,
                "avgTuitionByType", avgTuitionByType,
                "acceptanceDistribution", acceptanceBuckets,
                "tuitionDistribution", tuitionBuckets
        ));
    }

    @Transactional
    @DeleteMapping("/users/{id}")
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        favoriteRepository.deleteByUserId(id);
        userService.deleteUser(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/users/{id}/role")
    public ResponseEntity<User> changeRole(@PathVariable Long id, @RequestBody Map<String, String> body) {
        Role role = Role.valueOf(body.get("role"));
        User updated = userService.changeRole(id, role);
        return ResponseEntity.ok(updated);
    }
}
