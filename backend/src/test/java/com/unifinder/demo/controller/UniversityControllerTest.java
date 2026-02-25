package com.unifinder.demo.controller;

import com.unifinder.demo.config.JwtAuthFilter;
import com.unifinder.demo.config.JwtService;
import com.unifinder.demo.dto.PageResponse;
import com.unifinder.demo.entity.University;
import com.unifinder.demo.service.UniversityService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(UniversityController.class)
@AutoConfigureMockMvc(addFilters = false)
class UniversityControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private UniversityService universityService;

    @MockitoBean
    private JwtService jwtService;

    @MockitoBean
    private JwtAuthFilter jwtAuthFilter;

    private University createSampleUniversity() {
        return University.builder()
                .slug("mit").name("MIT").state("MA").city("Cambridge")
                .type("Private").tuitionOutState(55000).ranking(1)
                .build();
    }

    @Test
    void search_shouldReturnPageResponse() throws Exception {
        University uni = createSampleUniversity();
        PageResponse<University> page = new PageResponse<>(List.of(uni), 1, 1, 0, 12);
        when(universityService.search(any())).thenReturn(page);

        mockMvc.perform(get("/api/universities"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalElements").value(1))
                .andExpect(jsonPath("$.content[0].slug").value("mit"));
    }

    @Test
    void getBySlug_shouldReturnUniversity() throws Exception {
        University uni = createSampleUniversity();
        when(universityService.findBySlug("mit")).thenReturn(Optional.of(uni));

        mockMvc.perform(get("/api/universities/mit"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("MIT"));
    }

    @Test
    void getBySlug_shouldReturn404_whenNotFound() throws Exception {
        when(universityService.findBySlug("nonexistent")).thenReturn(Optional.empty());

        mockMvc.perform(get("/api/universities/nonexistent"))
                .andExpect(status().isNotFound());
    }

    @Test
    void getPopular_shouldReturnList() throws Exception {
        University uni = createSampleUniversity();
        when(universityService.getPopular()).thenReturn(List.of(uni));

        mockMvc.perform(get("/api/universities/popular"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].slug").value("mit"));
    }

    @Test
    void getCount_shouldReturnCount() throws Exception {
        when(universityService.getCount()).thenReturn(3794L);

        mockMvc.perform(get("/api/universities/count"))
                .andExpect(status().isOk())
                .andExpect(content().string("3794"));
    }
}
