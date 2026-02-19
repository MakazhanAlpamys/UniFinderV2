package com.unifinder.demo.repository;

import com.unifinder.demo.entity.Favorite;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface FavoriteRepository extends JpaRepository<Favorite, Long> {
    List<Favorite> findByUserId(Long userId);
    boolean existsByUserIdAndUniversitySlug(Long userId, String universitySlug);
    void deleteByUserIdAndUniversitySlug(Long userId, String universitySlug);
    void deleteByUserId(Long userId);
}
