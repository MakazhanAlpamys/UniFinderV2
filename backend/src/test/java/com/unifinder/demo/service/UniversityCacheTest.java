package com.unifinder.demo.service;

import com.unifinder.demo.entity.University;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

class UniversityCacheTest {

    private UniversityCache cache;

    @BeforeEach
    void setUp() {
        cache = new UniversityCache();
    }

    @Test
    void putAll_shouldPopulateCache() {
        List<University> universities = List.of(
                University.builder().slug("mit").name("MIT").build(),
                University.builder().slug("harvard").name("Harvard").build()
        );

        cache.putAll(universities);

        assertThat(cache.count()).isEqualTo(2);
    }

    @Test
    void put_shouldAddSingleUniversity() {
        cache.put(University.builder().slug("stanford").name("Stanford").build());

        assertThat(cache.count()).isEqualTo(1);
        assertThat(cache.getBySlug("stanford")).isPresent();
    }

    @Test
    void getBySlug_shouldReturnUniversity_whenExists() {
        cache.put(University.builder().slug("mit").name("MIT").build());

        Optional<University> result = cache.getBySlug("mit");

        assertThat(result).isPresent();
        assertThat(result.get().getName()).isEqualTo("MIT");
    }

    @Test
    void getBySlug_shouldReturnEmpty_whenNotExists() {
        Optional<University> result = cache.getBySlug("nonexistent");

        assertThat(result).isEmpty();
    }

    @Test
    void getAll_shouldReturnAllUniversities() {
        cache.put(University.builder().slug("mit").name("MIT").build());
        cache.put(University.builder().slug("harvard").name("Harvard").build());

        List<University> all = cache.getAll();

        assertThat(all).hasSize(2);
    }

    @Test
    void clear_shouldRemoveAll() {
        cache.put(University.builder().slug("mit").name("MIT").build());
        cache.clear();

        assertThat(cache.count()).isZero();
    }

    @Test
    void putAll_shouldClearExistingData() {
        cache.put(University.builder().slug("old").name("Old").build());

        cache.putAll(List.of(
                University.builder().slug("new1").name("New1").build()
        ));

        assertThat(cache.count()).isEqualTo(1);
        assertThat(cache.getBySlug("old")).isEmpty();
    }
}
