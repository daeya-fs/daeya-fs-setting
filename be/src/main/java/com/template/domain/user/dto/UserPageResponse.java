package com.template.domain.user.dto;

import java.util.List;

public record UserPageResponse(
        List<UserResponse> content,
        long totalElements,
        int page,
        int size,
        int totalPages
) {
}
