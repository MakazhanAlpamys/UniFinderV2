package com.unifinder.demo.service;

import com.unifinder.demo.dto.PageResponse;
import com.unifinder.demo.dto.UniversityFilterRequest;
import com.unifinder.demo.entity.University;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UniversityServiceTest {

    @Mock
    private UniversityCache universityCache;

    @InjectMocks
    private UniversityService universityService;

    private List<University> sampleUniversities;

    @BeforeEach
    void setUp() {
        sampleUniversities = List.of(
                University.builder()
                        .slug("mit").name("Massachusetts Institute of Technology")
                        .state("MA").city("Cambridge").country("USA").type("Private")
                        .tuitionOutState(55000).acceptanceRate(0.04).avgSat(1550)
                        .ranking(1).enrollment(11000).build(),
                University.builder()
                        .slug("harvard").name("Harvard University")
                        .state("MA").city("Cambridge").country("USA").type("Private")
                        .tuitionOutState(57000).acceptanceRate(0.03).avgSat(1520)
                        .ranking(2).enrollment(22000).build(),
                University.builder()
                        .slug("ut-austin").name("University of Texas at Austin")
                        .state("TX").city("Austin").country("USA").type("Public")
                        .tuitionOutState(40000).acceptanceRate(0.32).avgSat(1300)
                        .ranking(50).enrollment(52000).build()
        );
    }

    @Test
    void search_shouldReturnAllWhenNoFilters() {
        when(universityCache.getAll()).thenReturn(sampleUniversities);
        UniversityFilterRequest filter = new UniversityFilterRequest(
                null, null, null, null, null, null, null, null,
                null, null, null, null, null, null, null, null,
                "ranking", "asc", 0, 12
        );

        PageResponse<University> result = universityService.search(filter);

        assertThat(result.content()).hasSize(3);
        assertThat(result.totalElements()).isEqualTo(3);
    }

    @Test
    void search_shouldFilterByTextSearch() {
        when(universityCache.getAll()).thenReturn(sampleUniversities);
        UniversityFilterRequest filter = new UniversityFilterRequest(
                "Harvard", null, null, null, null, null, null, null,
                null, null, null, null, null, null, null, null,
                null, null, null, null
        );

        PageResponse<University> result = universityService.search(filter);

        assertThat(result.content()).hasSize(1);
        assertThat(result.content().getFirst().getSlug()).isEqualTo("harvard");
    }

    @Test
    void search_shouldFilterByState() {
        when(universityCache.getAll()).thenReturn(sampleUniversities);
        UniversityFilterRequest filter = new UniversityFilterRequest(
                null, null, "TX", null, null, null, null, null,
                null, null, null, null, null, null, null, null,
                null, null, null, null
        );

        PageResponse<University> result = universityService.search(filter);

        assertThat(result.content()).hasSize(1);
        assertThat(result.content().getFirst().getSlug()).isEqualTo("ut-austin");
    }

    @Test
    void search_shouldFilterByType() {
        when(universityCache.getAll()).thenReturn(sampleUniversities);
        UniversityFilterRequest filter = new UniversityFilterRequest(
                null, null, null, "Public", null, null, null, null,
                null, null, null, null, null, null, null, null,
                null, null, null, null
        );

        PageResponse<University> result = universityService.search(filter);

        assertThat(result.content()).hasSize(1);
        assertThat(result.content().getFirst().getType()).isEqualTo("Public");
    }

    @Test
    void search_shouldFilterByTuitionRange() {
        when(universityCache.getAll()).thenReturn(sampleUniversities);
        UniversityFilterRequest filter = new UniversityFilterRequest(
                null, null, null, null, null, 45000, null, null,
                null, null, null, null, null, null, null, null,
                null, null, null, null
        );

        PageResponse<University> result = universityService.search(filter);

        assertThat(result.content()).hasSize(1);
        assertThat(result.content().getFirst().getSlug()).isEqualTo("ut-austin");
    }

    @Test
    void search_shouldSortByNameAsc() {
        when(universityCache.getAll()).thenReturn(sampleUniversities);
        UniversityFilterRequest filter = new UniversityFilterRequest(
                null, null, null, null, null, null, null, null,
                null, null, null, null, null, null, null, null,
                "name", "asc", 0, 12
        );

        PageResponse<University> result = universityService.search(filter);

        assertThat(result.content().getFirst().getSlug()).isEqualTo("harvard");
    }

    @Test
    void search_shouldPaginate() {
        when(universityCache.getAll()).thenReturn(sampleUniversities);
        UniversityFilterRequest filter = new UniversityFilterRequest(
                null, null, null, null, null, null, null, null,
                null, null, null, null, null, null, null, null,
                "ranking", "asc", 0, 2
        );

        PageResponse<University> result = universityService.search(filter);

        assertThat(result.content()).hasSize(2);
        assertThat(result.totalElements()).isEqualTo(3);
        assertThat(result.totalPages()).isEqualTo(2);
    }

    @Test
    void findBySlug_shouldReturnUniversity() {
        University mit = sampleUniversities.getFirst();
        when(universityCache.getBySlug("mit")).thenReturn(Optional.of(mit));

        Optional<University> result = universityService.findBySlug("mit");

        assertThat(result).isPresent();
        assertThat(result.get().getName()).isEqualTo("Massachusetts Institute of Technology");
    }

    @Test
    void findBySlug_shouldReturnEmpty_whenNotFound() {
        when(universityCache.getBySlug("nonexistent")).thenReturn(Optional.empty());

        Optional<University> result = universityService.findBySlug("nonexistent");

        assertThat(result).isEmpty();
    }

    @Test
    void getPopular_shouldReturnTop12ByRanking() {
        when(universityCache.getAll()).thenReturn(sampleUniversities);

        List<University> result = universityService.getPopular();

        assertThat(result).hasSize(3);
        assertThat(result.getFirst().getRanking()).isEqualTo(1);
    }

    @Test
    void getCount_shouldReturnCacheSize() {
        when(universityCache.count()).thenReturn(3794L);

        long count = universityService.getCount();

        assertThat(count).isEqualTo(3794L);
    }

    @Test
    void recommend_shouldFilterBySatAndTuition() {
        when(universityCache.getAll()).thenReturn(sampleUniversities);

        List<University> result = universityService.recommend(1400, 1600, 60000, null, null, 10);

        assertThat(result).hasSize(2);
        assertThat(result).allMatch(u -> u.getAvgSat() >= 1400 && u.getAvgSat() <= 1600);
    }

    @Test
    void recommend_shouldFilterByState() {
        when(universityCache.getAll()).thenReturn(sampleUniversities);

        List<University> result = universityService.recommend(null, null, null, "TX", null, 10);

        assertThat(result).hasSize(1);
        assertThat(result.getFirst().getState()).isEqualTo("TX");
    }
}
