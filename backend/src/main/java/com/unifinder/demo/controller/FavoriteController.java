package com.unifinder.demo.controller;

import com.unifinder.demo.entity.University;
import com.unifinder.demo.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/favorites")
@RequiredArgsConstructor
public class FavoriteController {

    private final FavoriteService favoriteService;

    @GetMapping
    public ResponseEntity<List<University>> getFavorites(@AuthenticationPrincipal UserDetails user) {
        return ResponseEntity.ok(favoriteService.getUserFavorites(user.getUsername()));
    }

    @GetMapping("/check/{slug}")
    public ResponseEntity<Map<String, Boolean>> checkFavorite(
            @AuthenticationPrincipal UserDetails user,
            @PathVariable String slug) {
        boolean isFav = favoriteService.isFavorite(user.getUsername(), slug);
        return ResponseEntity.ok(Map.of("isFavorite", isFav));
    }

    @PostMapping("/{slug}")
    public ResponseEntity<Void> addFavorite(
            @AuthenticationPrincipal UserDetails user,
            @PathVariable String slug) {
        favoriteService.addFavorite(user.getUsername(), slug);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{slug}")
    public ResponseEntity<Void> removeFavorite(
            @AuthenticationPrincipal UserDetails user,
            @PathVariable String slug) {
        favoriteService.removeFavorite(user.getUsername(), slug);
        return ResponseEntity.ok().build();
    }
}
