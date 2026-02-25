package com.unifinder.demo.service;

import com.unifinder.demo.entity.Favorite;
import com.unifinder.demo.entity.University;
import com.unifinder.demo.entity.User;
import com.unifinder.demo.repository.FavoriteRepository;
import com.unifinder.demo.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class FavoriteServiceTest {

    @Mock
    private FavoriteRepository favoriteRepository;
    @Mock
    private UserRepository userRepository;
    @Mock
    private UniversityCache universityCache;

    @InjectMocks
    private FavoriteService favoriteService;

    private User createUser() {
        return User.builder().id(1L).email("test@example.com").build();
    }

    @Test
    void getUserFavorites_shouldReturnUniversities() {
        User user = createUser();
        Favorite fav = Favorite.builder().user(user).universitySlug("mit").build();
        University mit = University.builder().slug("mit").name("MIT").build();

        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(user));
        when(favoriteRepository.findByUserId(1L)).thenReturn(List.of(fav));
        when(universityCache.getBySlug("mit")).thenReturn(Optional.of(mit));

        List<University> result = favoriteService.getUserFavorites("test@example.com");

        assertThat(result).hasSize(1);
        assertThat(result.getFirst().getName()).isEqualTo("MIT");
    }

    @Test
    void isFavorite_shouldReturnTrue_whenExists() {
        User user = createUser();
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(user));
        when(favoriteRepository.existsByUserIdAndUniversitySlug(1L, "mit")).thenReturn(true);

        boolean result = favoriteService.isFavorite("test@example.com", "mit");

        assertThat(result).isTrue();
    }

    @Test
    void addFavorite_shouldSave_whenNotAlreadyFavorited() {
        User user = createUser();
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(user));
        when(favoriteRepository.existsByUserIdAndUniversitySlug(1L, "mit")).thenReturn(false);

        favoriteService.addFavorite("test@example.com", "mit");

        verify(favoriteRepository).save(any(Favorite.class));
    }

    @Test
    void addFavorite_shouldNotSave_whenAlreadyFavorited() {
        User user = createUser();
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(user));
        when(favoriteRepository.existsByUserIdAndUniversitySlug(1L, "mit")).thenReturn(true);

        favoriteService.addFavorite("test@example.com", "mit");

        verify(favoriteRepository, never()).save(any());
    }

    @Test
    void removeFavorite_shouldDelete() {
        User user = createUser();
        when(userRepository.findByEmail("test@example.com")).thenReturn(Optional.of(user));

        favoriteService.removeFavorite("test@example.com", "mit");

        verify(favoriteRepository).deleteByUserIdAndUniversitySlug(1L, "mit");
    }
}
