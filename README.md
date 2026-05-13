# daeya-fs-setting

Spring Boot + Next.js **풀스택 로컬용 보일러플레이트**입니다. 학습·스캐폴딩 용도로 맞춰 두었고, 인증·E2E·Docker 등은 **넣지 않았습니다** (필요 시 추가).

## 들어 있는 것

| 영역 | 내용 |
|------|------|
| **be** | Spring Boot 3.4, MyBatis, MariaDB, `ApiResponse` 공통 규약, User CRUD+페이지네이션, Swagger |
| **fe** | Next.js 16, pnpm, TanStack Query, 공통 UI, Spring API용 `fetch` 클라이언트(응답 언랩), `/playground`에서 User 연동 예시 |

## 빠른 시작 (로컬)

1. **MariaDB** 실행 후 [`be/schema.sql`](be/schema.sql) 적용  
2. **BE:** [`be/README.md`](be/README.md) — `be/.env` 생성 → `cd be` → `.\gradlew.bat bootRun` → Swagger `http://localhost:8080/swagger-ui.html`  
3. **FE:** [`fe/SETUP_GUIDE.md`](fe/SETUP_GUIDE.md) — `fe/.env.local`에 `NEXT_PUBLIC_API_URL=http://localhost:8080/api` → `cd fe` → `pnpm install` → `pnpm dev`  
4. 브라우저: `http://localhost:3000/playground` 에서 API 목록·CRUD 확인  

**연결 체크:** FE의 API base는 반드시 **`http://localhost:8080/api`** 까지 (끝에 `/api`). 없으면 요청이 Next(3000)로만 가서 404가 납니다.

## 사전 요건

- JDK **21**, **Node.js**(LTS 권장), **pnpm**, **MariaDB**

## 문서

- 백엔드 상세: [`be/README.md`](be/README.md)  
- 프론트 상세: [`fe/SETUP_GUIDE.md`](fe/SETUP_GUIDE.md)

## 보일러플레이트로 쓸 때

- 패키지/그룹 ID **`com.template`** 은 프로젝트 이름에 맞게 일괄 변경하는 것을 권장합니다.  
- **인증(`/auth`)** 은 FE 훅만 있고 BE 구현은 없습니다. 실서비스 전에 Spring Security 등으로 맞추면 됩니다.  
- **pnpm 10+** 는 Sharp 등 설치 스크립트 정책이 있어 [`fe/.npmrc`](fe/.npmrc) 를 참고하세요.

IDE에서 이 저장소 **루트**를 열면 `be` / `fe`를 한 워크스페이스에서 다룰 수 있습니다.
