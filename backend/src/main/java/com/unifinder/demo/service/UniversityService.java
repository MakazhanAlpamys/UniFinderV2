package com.unifinder.demo.service;

import com.unifinder.demo.dto.PageResponse;
import com.unifinder.demo.dto.UniversityFilterRequest;
import com.unifinder.demo.entity.University;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
public class UniversityService {

    private final UniversityCache universityCache;

    public PageResponse<University> search(UniversityFilterRequest f) {
        int page = f.page() != null ? f.page() : 0;
        int size = f.size() != null ? f.size() : 12;
        String sortBy = f.sortBy() != null ? f.sortBy() : "ranking";
        String sortDir = f.sortDir() != null ? f.sortDir() : "asc";

        Stream<University> stream = universityCache.getAll().stream();

        // Text search
        if (f.search() != null && !f.search().isBlank()) {
            String s = f.search().toLowerCase();
            stream = stream.filter(u ->
                    (u.getName() != null && u.getName().toLowerCase().contains(s)) ||
                    (u.getCity() != null && u.getCity().toLowerCase().contains(s)) ||
                    (u.getState() != null && u.getState().toLowerCase().contains(s)) ||
                    (u.getAlias() != null && u.getAlias().toLowerCase().contains(s))
            );
        }
        if (f.country() != null && !f.country().isBlank()) {
            stream = stream.filter(u -> f.country().equalsIgnoreCase(u.getCountry()));
        }
        if (f.state() != null && !f.state().isBlank()) {
            stream = stream.filter(u -> f.state().equalsIgnoreCase(u.getState()));
        }
        if (f.type() != null && !f.type().isBlank()) {
            stream = stream.filter(u -> f.type().equalsIgnoreCase(u.getType()));
        }
        if (f.minTuition() != null) {
            stream = stream.filter(u -> u.getTuitionOutState() != null && u.getTuitionOutState() >= f.minTuition());
        }
        if (f.maxTuition() != null) {
            stream = stream.filter(u -> u.getTuitionOutState() != null && u.getTuitionOutState() <= f.maxTuition());
        }
        if (f.minAcceptanceRate() != null) {
            stream = stream.filter(u -> u.getAcceptanceRate() != null && u.getAcceptanceRate() >= f.minAcceptanceRate());
        }
        if (f.maxAcceptanceRate() != null) {
            stream = stream.filter(u -> u.getAcceptanceRate() != null && u.getAcceptanceRate() <= f.maxAcceptanceRate());
        }

        if (f.minSat() != null) {
            stream = stream.filter(u -> u.getAvgSat() != null && u.getAvgSat() >= f.minSat());
        }
        if (f.maxSat() != null) {
            stream = stream.filter(u -> u.getAvgSat() != null && u.getAvgSat() <= f.maxSat());
        }


        List<University> filtered = stream.toList();

        // Sort
        Comparator<University> comparator = switch (sortBy) {
            case "tuition" -> Comparator.comparingInt(u -> u.getTuitionOutState() != null ? u.getTuitionOutState() : Integer.MAX_VALUE);
            case "acceptance" -> Comparator.comparingDouble(u -> u.getAcceptanceRate() != null ? u.getAcceptanceRate() : Double.MAX_VALUE);
            case "name" -> Comparator.comparing(University::getName, String.CASE_INSENSITIVE_ORDER);
            default -> Comparator.comparingInt(u -> u.getRanking() != null ? u.getRanking() : Integer.MAX_VALUE);
        };
        if ("desc".equalsIgnoreCase(sortDir)) {
            comparator = comparator.reversed();
        }
        List<University> sorted = filtered.stream().sorted(comparator).toList();

        // Paginate
        int total = sorted.size();
        int totalPages = (int) Math.ceil((double) total / size);
        int from = Math.min(page * size, total);
        int to = Math.min(from + size, total);
        List<University> content = sorted.subList(from, to);

        return new PageResponse<>(content, total, totalPages, page, size);
    }

    public Optional<University> findBySlug(String slug) {
        return universityCache.getBySlug(slug);
    }

    public List<University> getPopular() {
        return universityCache.getAll().stream()
                .filter(u -> u.getRanking() != null)
                .sorted(Comparator.comparingInt(University::getRanking))
                .limit(12)
                .toList();
    }

    public long getCount() {
        return universityCache.count();
    }

    public List<University> getAll() {
        return universityCache.getAll();
    }

    public List<University> recommend(Integer minSat, Integer maxSat, Integer maxTuition,
                                       String state, String type, int limit) {
        Stream<University> stream = universityCache.getAll().stream();

        if (state != null && !state.isBlank()) {
            stream = stream.filter(u -> state.equalsIgnoreCase(u.getState()));
        }
        if (type != null && !type.isBlank()) {
            stream = stream.filter(u -> type.equalsIgnoreCase(u.getType()));
        }
        if (maxTuition != null) {
            stream = stream.filter(u -> u.getTuitionOutState() != null && u.getTuitionOutState() <= maxTuition);
        }
        if (minSat != null) {
            stream = stream.filter(u -> u.getAvgSat() != null && u.getAvgSat() >= minSat);
        }
        if (maxSat != null) {
            stream = stream.filter(u -> u.getAvgSat() != null && u.getAvgSat() <= maxSat);
        }

        return stream
                .sorted(Comparator.comparingInt(u -> u.getRanking() != null ? u.getRanking() : Integer.MAX_VALUE))
                .limit(limit)
                .toList();
    }
}
