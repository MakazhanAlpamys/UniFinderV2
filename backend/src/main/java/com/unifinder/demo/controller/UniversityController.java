package com.unifinder.demo.controller;

import com.unifinder.demo.dto.PageResponse;
import com.unifinder.demo.dto.UniversityFilterRequest;
import com.unifinder.demo.entity.University;
import com.unifinder.demo.service.UniversityService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/universities")
@RequiredArgsConstructor
public class UniversityController {

    private final UniversityService universityService;

    @GetMapping
    public ResponseEntity<PageResponse<University>> search(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String country,
            @RequestParam(required = false) String state,
            @RequestParam(required = false) String type,
            @RequestParam(required = false) Integer minTuition,
            @RequestParam(required = false) Integer maxTuition,
            @RequestParam(required = false) Double minAcceptanceRate,
            @RequestParam(required = false) Double maxAcceptanceRate,
            @RequestParam(required = false) Double minGpa,
            @RequestParam(required = false) Integer minSat,
            @RequestParam(required = false) Integer maxSat,
            @RequestParam(required = false) List<String> majors,
            @RequestParam(required = false) Boolean hasDormitory,
            @RequestParam(required = false) Boolean hasSportsTeams,
            @RequestParam(required = false) Boolean requiresToefl,
            @RequestParam(required = false) Boolean requiresIelts,
            @RequestParam(defaultValue = "ranking") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir,
            @RequestParam(defaultValue = "0") Integer page,
            @RequestParam(defaultValue = "12") Integer size
    ) {
        UniversityFilterRequest filter = new UniversityFilterRequest(
                search, country, state, type, minTuition, maxTuition,
                minAcceptanceRate, maxAcceptanceRate, minGpa, minSat, maxSat,
                majors, hasDormitory, hasSportsTeams, requiresToefl, requiresIelts,
                sortBy, sortDir, page, size
        );
        return ResponseEntity.ok(universityService.search(filter));
    }

    @GetMapping("/{slug}")
    public ResponseEntity<University> getBySlug(@PathVariable String slug) {
        return universityService.findBySlug(slug)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/popular")
    public ResponseEntity<List<University>> getPopular() {
        return ResponseEntity.ok(universityService.getPopular());
    }

    @GetMapping("/count")
    public ResponseEntity<Long> getCount() {
        return ResponseEntity.ok(universityService.getCount());
    }

    @GetMapping("/all")
    public ResponseEntity<List<University>> getAll() {
        return ResponseEntity.ok(universityService.getAll());
    }

    @GetMapping("/recommend")
    public ResponseEntity<List<University>> getRecommendations(
            @RequestParam(required = false) Integer minSat,
            @RequestParam(required = false) Integer maxSat,
            @RequestParam(required = false) Integer maxTuition,
            @RequestParam(required = false) String state,
            @RequestParam(required = false) String type,
            @RequestParam(defaultValue = "20") Integer limit
    ) {
        return ResponseEntity.ok(universityService.recommend(minSat, maxSat, maxTuition, state, type, limit));
    }
}
