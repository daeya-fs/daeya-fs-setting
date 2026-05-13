package com.template.domain.user;

import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;
import java.util.Optional;

@Mapper
public interface UserMapper {
    long countAll();

    List<User> findAllPaged(@Param("offset") int offset, @Param("limit") int limit);

    Optional<User> findById(Long id);
    boolean existsByUserId(String userId);
    boolean existsByUserEmail(String userEmail);
    void insert(User user);
    void update(User user);
    void deleteById(Long id);
}
