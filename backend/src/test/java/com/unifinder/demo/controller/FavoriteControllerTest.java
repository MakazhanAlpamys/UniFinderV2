package com.unifinder.demo.controller;

import com.unifinder.demo.entity.University;
import com.unifinder.demo.service.FavoriteService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.user;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
class FavoriteControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private FavoriteService favoriteService;

    @Test
    void getFavorites_shouldReturnList() throws Exception {
        University uni = University.builder().slug("mit").name("MIT").build();
        when(favoriteService.getUserFavorites("test@example.com")).thenReturn(List.of(uni));

        mockMvc.perform(get("/api/favorites").with(user("test@example.com")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].slug").value("mit"));
    }

    @Test
    void checkFavorite_shouldReturnStatus() throws Exception {
        when(favoriteService.isFavorite("test@example.com", "mit")).thenReturn(true);

        mockMvc.perform(get("/api/favorites/check/mit").with(user("test@example.com")))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.isFavorite").value(true));
    }

    @Test
    void addFavorite_shouldReturn200() throws Exception {
        mockMvc.perform(post("/api/favorites/mit").with(user("test@example.com")))
                .andExpect(status().isOk());

        verify(favoriteService).addFavorite("test@example.com", "mit");
    }

    @Test
    void removeFavorite_shouldReturn200() throws Exception {
        mockMvc.perform(delete("/api/favorites/mit").with(user("test@example.com")))
                .andExpect(status().isOk());

        verify(favoriteService).removeFavorite("test@example.com", "mit");
    }
}
