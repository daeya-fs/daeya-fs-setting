// API 공통 규격
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

/** Spring `com.template.common.ApiResponse` JSON (런타임; apiClient가 `data`만 반환) */
export interface SpringApiEnvelope<T = unknown> {
  success: boolean;
  data: T;
  message: string;
}

/** Spring UserResponse DTO */
export interface SpringUserResponse {
  id: number;
  userId: string;
  userName: string;
  userEmail: string;
  userRole: string;
  createdAt: string;
  updatedAt: string;
}

export interface UserPageResponse {
  content: SpringUserResponse[];
  totalElements: number;
  page: number;
  size: number;
  totalPages: number;
}

export interface CreateSpringUserRequest {
  userId: string;
  userPw: string;
  userName: string;
  userEmail: string;
}

export interface UpdateSpringUserRequest {
  userName: string;
  userEmail: string;
}

// ApiClient 요청 설정
export interface RequestConfig {
  method?: HttpMethod;
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean>; // 쿼리 스트링
  body?: unknown;
  timeout?: number;
  signal?: AbortSignal;
}

//  ApiClient 초기화 옵션
export interface ApiClientOptions {
  baseURL: string;
  timeout?: number;
  headers?: Record<string, string>;
  interceptors?: {
    request?: RequestInterceptor[];
    response?: ResponseInterceptor[];
  };
}

export type RequestInterceptor = (
  config: RequestConfig,
) => RequestConfig | Promise<RequestConfig>;
export type ResponseInterceptor = <T = unknown>(
  response: SpringApiEnvelope<T>,
) => SpringApiEnvelope<T> | Promise<SpringApiEnvelope<T>>;

// React Query 관련 타입
export interface QueryOptions {
  enabled?: boolean;
  staleTime?: number;
  cacheTime?: number;
  refetchOnWindowFocus?: boolean;
  refetchOnReconnect?: boolean;
  retry?: boolean | number;
}

export interface MutationOptions {
  onSuccess?: (data: unknown) => void;
  onError?: (error: unknown) => void;
  onSettled?: () => void;
}

// 목록 조회(Filter, Sort, Pagination) 파라미터
export interface FilterParams {
  search?: string;
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  [key: string]: string | number | boolean | undefined;
}

export interface SortParams {
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

/** 통합 목록 쿼리 파라미터 */
export type ListQueryParams = FilterParams & SortParams & PaginationParams;

// API 엔드포인트 관리
export const API_ENDPOINTS = {
  auth: {
    login: "/auth/login",
    logout: "/auth/logout",
    refresh: "/auth/refresh",
    profile: "/auth/profile",
  },
  users: {
    list: "/users",
    detail: (id: string | number) => `/users/${id}`,
    create: "/users",
    update: (id: string | number) => `/users/${id}`,
    delete: (id: string | number) => `/users/${id}`,
  },
} as const;
