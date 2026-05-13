import { env } from "@//lib/env";
import { RequestConfig } from "@//shared/types/api";

/** Shape of Spring `com.template.common.ApiResponse<T>` JSON */
function isSpringApiEnvelope(
  value: unknown,
): value is { success: boolean; data: unknown; message?: unknown } {
  return (
    typeof value === "object" &&
    value !== null &&
    "success" in value &&
    typeof (value as { success: unknown }).success === "boolean" &&
    "data" in value
  );
}

function parseJsonBody<T>(parsed: unknown): T {
  if (!isSpringApiEnvelope(parsed)) {
    return parsed as T;
  }
  if (!parsed.success) {
    const msg =
      typeof parsed.message === "string"
        ? parsed.message
        : "요청이 실패했습니다.";
    throw new Error(msg);
  }
  return parsed.data as T;
}

class ApiClient {
  private baseURL: string;
  private authToken: string | null = null; // 1. 메모리에 토큰 저장

  constructor() {
    const apiUrl = env.apiUrl;

    if (!apiUrl) {
      // 빌드 시점이나 런타임에 주소가 없으면 바로 알려줌
      console.warn("⚠️ API_URL이 설정되지 않았습니다. .env 파일을 확인하세요.");
    }

    this.baseURL = apiUrl || "";
  }

  /**
   * 인증 토큰 설정 (로그인 성공 시 호출)
   */
  public setAuthToken(token: string) {
    this.authToken = token;
  }

  /**
   * 인증 토큰 삭제 (로그아웃 시 호출)
   */
  public clearAuthToken() {
    this.authToken = null;
  }

  public async get<T>(endpoint: string, config?: RequestConfig) {
    return this.request<T>(endpoint, { ...config, method: "GET" });
  }

  public async post<T>(endpoint: string, config?: RequestConfig) {
    return this.request<T>(endpoint, { ...config, method: "POST" });
  }

  public async put<T>(endpoint: string, config?: RequestConfig) {
    return this.request<T>(endpoint, { ...config, method: "PUT" });
  }

  public async delete<T>(endpoint: string, config?: RequestConfig) {
    return this.request<T>(endpoint, { ...config, method: "DELETE" });
  }

  private async request<T>(
    endpoint: string,
    config: RequestConfig = {},
  ): Promise<T> {
    const { params, headers, body, method, ...rest } = config;

    const trimmedEndpoint = endpoint.trim();
    const isAbsolute = /^https?:\/\//i.test(trimmedEndpoint);

    // 1. URL 조립 (절대 URL이면 base 생략 — 예: 외부 공개 API)
    const baseUrl = this.baseURL.replace(/\/+$/, "");
    const path = trimmedEndpoint.replace(/^\/+/, "");

    if (!isAbsolute && !baseUrl) {
      throw new Error(
        "NEXT_PUBLIC_API_URL이 없습니다. fe/.env.local에 NEXT_PUBLIC_API_URL=http://localhost:8080/api 를 넣고 Next.js dev 서버를 재시작하세요. (.env.example 참고)",
      );
    }

    let fullUrl = isAbsolute
      ? trimmedEndpoint
      : `${baseUrl}/${path}`;

    if (params) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) searchParams.append(key, String(value));
      });
      fullUrl += `?${searchParams.toString()}`;
    }

    // 2. Body 직렬화
    const serializedBody =
      body && typeof body === "object"
        ? JSON.stringify(body)
        : (body as BodyInit);

    try {
      const response = await fetch(fullUrl, {
        ...rest,
        method,
        headers: {
          "Content-Type": "application/json",
          // 2. 토큰이 있을 경우 Authorization 헤더 자동 추가
          ...(this.authToken && { Authorization: `Bearer ${this.authToken}` }),
          ...headers,
        },
        body: serializedBody,
      });

      const rawText = await response.text();

      if (!response.ok) {
        let message = `HTTP Error! status: ${response.status}`;
        if (rawText) {
          try {
            const errParsed = JSON.parse(rawText) as unknown;
            if (
              isSpringApiEnvelope(errParsed) &&
              typeof errParsed.message === "string"
            ) {
              message = errParsed.message;
            } else if (
              typeof errParsed === "object" &&
              errParsed !== null &&
              "message" in errParsed &&
              typeof (errParsed as { message: unknown }).message === "string"
            ) {
              message = (errParsed as { message: string }).message;
            }
          } catch {
            /* non-JSON error body */
          }
        }
        throw new Error(message);
      }

      if (!rawText) {
        return undefined as T;
      }

      const parsed: unknown = JSON.parse(rawText);
      return parseJsonBody<T>(parsed);
    } catch (error) {
      console.error("Fetch Error:", fullUrl, error);
      throw error;
    }
  }
}

export const apiClient = new ApiClient();
