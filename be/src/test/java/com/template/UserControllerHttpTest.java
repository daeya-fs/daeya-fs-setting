package com.template;

import com.template.domain.user.User;
import com.template.domain.user.UserController;
import com.template.domain.user.UserService;
import com.template.domain.user.dto.UserPageResponse;
import com.template.domain.user.dto.UserResponse;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(controllers = UserController.class)
class UserControllerHttpTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private UserService userService;

    @Test
    void listUsers_returnsWrappedPage() throws Exception {
        when(userService.getUserPage(1, 10)).thenReturn(
                new UserPageResponse(List.of(), 0L, 1, 10, 0));

        mockMvc.perform(get("/api/users").param("page", "1").param("size", "10"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.totalElements").value(0))
                .andExpect(jsonPath("$.data.page").value(1));
    }

    @Test
    void getOne_returnsUser() throws Exception {
        User entity = new User("u1", "pw", "Name", "e@e.com");
        entity.setId(2L);
        when(userService.getUser(2L)).thenReturn(new UserResponse(entity));

        mockMvc.perform(get("/api/users/2"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.id").value(2))
                .andExpect(jsonPath("$.data.userId").value("u1"));
    }
}
