import { useQueryClient } from "@tanstack/react-query";
import { useMutation, useQuery } from "@//shared/hooks/useQuery";
import { apiClient } from "@//shared/api/client";
import {
  API_ENDPOINTS,
  type CreateSpringUserRequest,
  type SpringUserResponse,
  type UpdateSpringUserRequest,
  type UserPageResponse,
} from "@//shared/types";

export const userKeys = {
  all: ["users"] as const,
  list: (page: number, size: number) =>
    ["users", "list", page, size] as const,
};

export function useUserList(page: number, size: number) {
  return useQuery<UserPageResponse>({
    queryKey: userKeys.list(page, size),
    queryFn: () =>
      apiClient.get<UserPageResponse>(API_ENDPOINTS.users.list, {
        params: { page, size },
      }),
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();
  return useMutation<SpringUserResponse, Error, CreateSpringUserRequest>({
    mutationFn: (body) =>
      apiClient.post<SpringUserResponse>(API_ENDPOINTS.users.create, {
        body,
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();
  return useMutation<
    SpringUserResponse,
    Error,
    { id: number; body: UpdateSpringUserRequest }
  >({
    mutationFn: ({ id, body }) =>
      apiClient.put<SpringUserResponse>(API_ENDPOINTS.users.update(id), {
        body,
      }),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: (id) =>
      apiClient.delete<void>(API_ENDPOINTS.users.delete(id)),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: userKeys.all });
    },
  });
}
