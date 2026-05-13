package com.template.domain.user;

import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
public class User {

    private Long id;
    private String userId;
    private String userPw;
    private String userName;
    private String userEmail;
    private String userRole;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public User(String userId, String userPw, String userName, String userEmail) {
        this.userId = userId;
        this.userPw = userPw;
        this.userName = userName;
        this.userEmail = userEmail;
        this.userRole = "ROLE_USER";
    }

    public void update(String userName, String userEmail) {
        this.userName = userName;
        this.userEmail = userEmail;
    }
}
