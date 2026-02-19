package com.unifinder.demo.dto;

import java.util.List;

public record UniversityFilterRequest(
    String search,
    String country,
    String state,
    String type,
    Integer minTuition,
    Integer maxTuition,
    Double minAcceptanceRate,
    Double maxAcceptanceRate,
    Double minGpa,
    Integer minSat,
    Integer maxSat,
    List<String> majors,
    Boolean hasDormitory,
    Boolean hasSportsTeams,
    Boolean requiresToefl,
    Boolean requiresIelts,
    String sortBy,
    String sortDir,
    Integer page,
    Integer size
) {}
