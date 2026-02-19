package com.unifinder.demo.service;

import com.unifinder.demo.entity.University;
import jakarta.annotation.PostConstruct;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.nio.charset.StandardCharsets;
import java.util.*;

@Service
@Slf4j
public class CsvLoaderService {

    private final UniversityCache universityCache;

    public CsvLoaderService(UniversityCache universityCache) {
        this.universityCache = universityCache;
    }

    @PostConstruct
    public void loadOnStartup() {
        loadFromCsv();
    }

    public void loadFromCsv() {
        log.info("Loading universities from CSV...");
        List<University> universities = new ArrayList<>();

        try (InputStream is = getClass().getClassLoader().getResourceAsStream("Most-Recent-Cohorts-Institution.csv")) {
            if (is == null) {
                log.error("CSV file not found in classpath! Place it in src/main/resources/");
                return;
            }
            BufferedReader reader = new BufferedReader(new InputStreamReader(is, StandardCharsets.UTF_8));
            String headerLine = reader.readLine();
            if (headerLine == null) return;

            String[] headers = parseCsvLine(headerLine);
            Map<String, Integer> colIndex = new HashMap<>();
            for (int i = 0; i < headers.length; i++) {
                colIndex.put(headers[i].trim(), i);
            }

            String line;
            while ((line = reader.readLine()) != null) {
                try {
                    String[] cols = parseCsvLine(line);
                    University uni = parseRow(cols, colIndex);
                    if (uni != null) {
                        universities.add(uni);
                    }
                } catch (Exception e) {
                    // skip malformed row
                }
            }
        } catch (Exception e) {
            log.error("Failed to load CSV: {}", e.getMessage());
            return;
        }

        // Compute ranking by acceptance rate (lower = better)
        List<University> ranked = universities.stream()
                .filter(u -> u.getAcceptanceRate() != null && u.getAcceptanceRate() > 0)
                .sorted(Comparator.comparingDouble(University::getAcceptanceRate))
                .toList();
        for (int i = 0; i < ranked.size(); i++) {
            ranked.get(i).setRanking(i + 1);
        }

        universityCache.putAll(universities);
        log.info("Loaded {} universities from CSV ({} with ranking)", universities.size(), ranked.size());
    }

    private University parseRow(String[] cols, Map<String, Integer> idx) {
        String name = getStr(cols, idx, "INSTNM");
        if (name == null || name.isBlank()) return null;

        // Only currently operating institutions
        String curroper = getStr(cols, idx, "CURROPER");
        if (!"1".equals(curroper)) return null;

        // Only degree-granting (HIGHDEG >= 2 means at least Associate)
        Integer highDeg = getInt(cols, idx, "HIGHDEG");
        if (highDeg == null || highDeg < 2) return null;

        // Skip distance-only
        String distOnly = getStr(cols, idx, "DISTANCEONLY");
        if ("1".equals(distOnly)) return null;

        String slug = toSlug(name);
        String city = getStr(cols, idx, "CITY");
        String state = getStr(cols, idx, "STABBR");
        String zip = getStr(cols, idx, "ZIP");
        String instUrl = getStr(cols, idx, "INSTURL");
        String accred = getStr(cols, idx, "ACCREDAGENCY");
        String alias = getStr(cols, idx, "ALIAS");

        Integer control = getInt(cols, idx, "CONTROL");
        String type = null;
        if (control != null) {
            type = switch (control) {
                case 1 -> "Public";
                case 2 -> "Private";
                case 3 -> "For-Profit";
                default -> null;
            };
        }

        if (instUrl != null && !instUrl.startsWith("http")) {
            instUrl = "https://" + instUrl;
        }

        return University.builder()
                .slug(slug)
                .name(name)
                .country("USA")
                .city(city)
                .state(state)
                .zip(zip)
                .type(type)
                .tuitionInState(getInt(cols, idx, "TUITIONFEE_IN"))
                .tuitionOutState(getInt(cols, idx, "TUITIONFEE_OUT"))
                .acceptanceRate(getDouble(cols, idx, "ADM_RATE"))
                .avgSat(getInt(cols, idx, "SAT_AVG"))
                .avgAct(getInt(cols, idx, "ACTCMMID"))
                .enrollment(getInt(cols, idx, "UGDS"))
                .websiteUrl(instUrl)
                .roomAndBoard(getInt(cols, idx, "ROOMBOARD_ON"))
                .retentionRate(getDouble(cols, idx, "RET_FT4"))
                .avgFacultySalary(getInt(cols, idx, "AVGFACSAL"))
                .pctFullTimeFaculty(getDouble(cols, idx, "PFTFAC"))
                .medianEarnings(getInt(cols, idx, "MN_EARN_WNE_P10"))
                .medianDebt(getInt(cols, idx, "DEBT_MDN"))
                .latitude(getDouble(cols, idx, "LATITUDE"))
                .longitude(getDouble(cols, idx, "LONGITUDE"))
                .highestDegree(highDeg)
                .accreditation(accred)
                .alias(alias)
                .build();
    }

    /* ── CSV helpers ──────────────────────────────────────────────────── */

    private String getStr(String[] cols, Map<String, Integer> idx, String col) {
        Integer i = idx.get(col);
        if (i == null || i >= cols.length) return null;
        String v = cols[i].trim();
        if (v.isEmpty() || "NULL".equalsIgnoreCase(v) || "PrivacySuppressed".equalsIgnoreCase(v)) return null;
        return v;
    }

    private Integer getInt(String[] cols, Map<String, Integer> idx, String col) {
        String s = getStr(cols, idx, col);
        if (s == null) return null;
        try { return (int) Double.parseDouble(s); } catch (NumberFormatException e) { return null; }
    }

    private Double getDouble(String[] cols, Map<String, Integer> idx, String col) {
        String s = getStr(cols, idx, col);
        if (s == null) return null;
        try { return Double.parseDouble(s); } catch (NumberFormatException e) { return null; }
    }

    private String toSlug(String name) {
        return name.toLowerCase()
                .replaceAll("[^a-z0-9\\s-]", "")
                .replaceAll("\\s+", "-")
                .replaceAll("-+", "-")
                .replaceAll("^-|-$", "");
    }

    /**
     * RFC 4180 compliant CSV line parser - handles quoted fields with commas and escaped quotes.
     */
    private String[] parseCsvLine(String line) {
        List<String> fields = new ArrayList<>();
        int i = 0;
        int len = line.length();
        while (i < len) {
            if (line.charAt(i) == '"') {
                // Quoted field
                StringBuilder sb = new StringBuilder();
                i++; // skip opening quote
                while (i < len) {
                    if (line.charAt(i) == '"') {
                        if (i + 1 < len && line.charAt(i + 1) == '"') {
                            sb.append('"');
                            i += 2;
                        } else {
                            i++; // skip closing quote
                            break;
                        }
                    } else {
                        sb.append(line.charAt(i));
                        i++;
                    }
                }
                fields.add(sb.toString());
                if (i < len && line.charAt(i) == ',') i++; // skip comma
            } else {
                int next = line.indexOf(',', i);
                if (next == -1) {
                    fields.add(line.substring(i));
                    break;
                } else {
                    fields.add(line.substring(i, next));
                    i = next + 1;
                }
            }
        }
        return fields.toArray(new String[0]);
    }
}
