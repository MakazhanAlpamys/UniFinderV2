package com.unifinder.demo.service;

import com.unifinder.demo.entity.University;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class UniversityCache {

    private final ConcurrentHashMap<String, University> cache = new ConcurrentHashMap<>();

    public void putAll(List<University> universities) {
        cache.clear();
        universities.forEach(u -> cache.put(u.getSlug(), u));
    }

    public void put(University university) {
        cache.put(university.getSlug(), university);
    }

    public Optional<University> getBySlug(String slug) {
        return Optional.ofNullable(cache.get(slug));
    }

    public List<University> getAll() {
        return new ArrayList<>(cache.values());
    }

    public long count() {
        return cache.size();
    }

    public void clear() {
        cache.clear();
    }
}
