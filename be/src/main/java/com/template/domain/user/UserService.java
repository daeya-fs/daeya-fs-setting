package com.template.domain.user;

import com.template.domain.user.dto.UserPageResponse;
import com.template.domain.user.dto.UserRequest;
import com.template.domain.user.dto.UserResponse;
import com.template.domain.user.dto.UserUpdateRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserService {

    private final UserMapper userMapper;

    public UserPageResponse getUserPage(int page, int size) {
        int safePage = page < 1 ? 1 : page;
        int safeSize = size < 1 ? 10 : Math.min(size, 100);
        long total = userMapper.countAll();
        int totalPages = total == 0 ? 0 : (int) Math.ceil((double) total / safeSize);
        int offset = (safePage - 1) * safeSize;
        List<UserResponse> content = userMapper.findAllPaged(offset, safeSize).stream()
                .map(UserResponse::new)
                .toList();
        return new UserPageResponse(content, total, safePage, safeSize, totalPages);
    }

    public UserResponse getUser(Long id) {
        User user = userMapper.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 사용자입니다."));
        return new UserResponse(user);
    }

    @Transactional
    public UserResponse createUser(UserRequest request) {
        if (userMapper.existsByUserId(request.getUserId())) {
            throw new IllegalArgumentException("이미 사용 중인 아이디입니다.");
        }
        if (userMapper.existsByUserEmail(request.getUserEmail())) {
            throw new IllegalArgumentException("이미 사용 중인 이메일입니다.");
        }
        User user = new User(
                request.getUserId(),
                request.getUserPw(),
                request.getUserName(),
                request.getUserEmail()
        );
        userMapper.insert(user);
        return new UserResponse(user);
    }

    @Transactional
    public UserResponse updateUser(Long id, UserUpdateRequest request) {
        User user = userMapper.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 사용자입니다."));
        user.update(request.getUserName(), request.getUserEmail());
        userMapper.update(user);
        return new UserResponse(user);
    }

    @Transactional
    public void deleteUser(Long id) {
        userMapper.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("존재하지 않는 사용자입니다."));
        userMapper.deleteById(id);
    }
}
