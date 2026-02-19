package com.unifinder.demo.service;

import com.unifinder.demo.entity.Favorite;
import com.unifinder.demo.entity.University;
import com.unifinder.demo.entity.User;
import com.unifinder.demo.repository.FavoriteRepository;
import com.unifinder.demo.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FavoriteService {

    private final FavoriteRepository favoriteRepository;
    private final UserRepository userRepository;
    private final UniversityCache universityCache;

    public List<University> getUserFavorites(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return favoriteRepository.findByUserId(user.getId())
                .stream()
                .map(Favorite::getUniversitySlug)
                .map(universityCache::getBySlug)
                .filter(java.util.Optional::isPresent)
                .map(java.util.Optional::get)
                .toList();
    }

    public boolean isFavorite(String email, String slug) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return favoriteRepository.existsByUserIdAndUniversitySlug(user.getId(), slug);
    }

    @Transactional
    public void addFavorite(String email, String slug) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        if (!favoriteRepository.existsByUserIdAndUniversitySlug(user.getId(), slug)) {
            Favorite favorite = Favorite.builder()
                    .user(user)
                    .universitySlug(slug)
                    .build();
            favoriteRepository.save(favorite);
        }
    }

    @Transactional
    public void removeFavorite(String email, String slug) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        favoriteRepository.deleteByUserIdAndUniversitySlug(user.getId(), slug);
    }

    public long getTotalFavoritesCount() {
        return favoriteRepository.count();
    }
}
