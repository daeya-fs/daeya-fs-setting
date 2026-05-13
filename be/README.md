# Backend Template

Spring Boot 3 + MyBatis + MariaDB REST API 보일러플레이트입니다.  
프론트엔드는 별도 디렉터리(예: 형제 폴더 `fe`의 Next.js)에서 `fetch`로 이 API를 호출하는 전제를 두었습니다.

## 기술 스택

| 구분 | 기술 |
|------|------|
| 런타임 | Java 21 |
| 프레임워크 | Spring Boot 3.4 |
| DB 접근 | MyBatis 3 (`mybatis-spring-boot-starter`) |
| DB | MariaDB |
| 검증 | `spring-boot-starter-validation` |
| API 문서 | springdoc-openapi (Swagger UI) |
| 기타 | Lombok, spring-dotenv (`.env` 로드) |

## 사전 요구 사항

- **Java 21** (JDK)
- **MariaDB** 가동 중 (로컬 또는 원격)
- Windows: 저장소 루트에서 `gradlew.bat` 사용 (Gradle 별도 설치 없이 실행 가능)

## 디렉터리 구조

```
be/
├── schema.sql                 ← DB 최초 생성·테이블 정의 (다른 환경에서 그대로 실행)
├── .env.example               ← 환경변수 예시 (실제 비밀번호는 .env에만)
├── build.gradle.kts
├── gradlew / gradlew.bat
├── settings.gradle.kts
└── src/main/
    ├── java/com/template/
    │   ├── BackendApplication.java
    │   ├── common/
    │   │   ├── ApiResponse.java        ← 공통 응답 래퍼
    │   │   └── GlobalExceptionHandler.java
    │   ├── config/
    │   │   ├── CorsConfig.java         ← /api/** CORS
    │   │   └── SwaggerConfig.java
    │   └── domain/user/                ← 도메인별 패키지 (복붙 템플릿의 기준)
    │       ├── User.java
    │       ├── UserMapper.java
    │       ├── UserService.java
    │       ├── UserController.java
    │       └── dto/
    └── resources/
        ├── application.yml
        └── mappers/
            └── UserMapper.xml
```

## 데이터베이스 설정

### 1) 스키마 적용

루트의 **`schema.sql`**을 MariaDB 클라이언트(DBeaver 등)에서 실행합니다.  
`mydb` 데이터베이스와 `users` 테이블이 생성됩니다.

이미 DB가 있다면 `schema.sql`의 `CREATE DATABASE` / `CREATE TABLE`을 환경에 맞게 조정하세요.

### 2) 환경 변수

```powershell
copy .env.example .env
```

`.env` 예시:

```env
DB_URL=jdbc:mariadb://localhost:3306/mydb
DB_USERNAME=root
DB_PASSWORD=실제_비밀번호
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

- `CORS_ALLOWED_ORIGINS`는 쉼표로 여러 출처를 넣을 수 있습니다.
- `.env`는 Git에 올리지 마세요 (`.gitignore`에 포함).

## 실행

```powershell
cd be
.\gradlew.bat bootRun
```

- 기본 포트: **8080**
- Swagger UI: **http://localhost:8080/swagger-ui.html**

### 포트 8080 충돌 시

다른 Spring Boot나 프로세스가 8080을 쓰고 있으면 기동에 실패합니다.  
사용 중인 프로세스를 종료하거나 `application.yml`의 `server.port`를 변경하세요.

## API 규칙

### 응답 형식

대부분의 엔드포인트는 `ApiResponse<T>` 형태입니다.

```json
{
  "success": true,
  "data": { ... },
  "message": "ok"
}
```

검증 실패·`IllegalArgumentException` 등은 `GlobalExceptionHandler`에서 `success: false`와 메시지로 처리합니다.

### User CRUD (예시)

| Method | Path | 설명 |
|--------|------|------|
| GET | `/api/users?page=&size=` | 페이지 목록 (기본 page=1, size=10; size 최대 100) |
| GET | `/api/users/{id}` | 단건 |
| POST | `/api/users` | 생성 |
| PUT | `/api/users/{id}` | 수정 |
| DELETE | `/api/users/{id}` | 삭제 |

프론트는 **`NEXT_PUBLIC_API_URL`에 `/api`까지 포함**해 맞춥니다 (예: `http://localhost:8080/api`). 코드에서 경로는 `/users` 형태입니다.

## MyBatis

- Mapper 인터페이스: `src/main/java/.../domain/*/XxxMapper.java`
- SQL XML: `src/main/resources/mappers/XxxMapper.xml` (`namespace`는 인터페이스 FQCN과 일치)
- `application.yml`의 `log-impl: StdOutImpl`은 **개발용**으로 SQL이 콘솔에 출력됩니다. 운영에서는 제거하거나 로깅 레벨을 조정하는 것을 권장합니다.

## 새 도메인 추가 (복붙 템플릿)

`domain/user`를 기준으로 새 도메인을 만듭니다.

1. `domain/user` 폴더를 복사해 `domain/post` 등 이름 변경  
2. **폴더 안의 모든 Java 파일**을 열어 `User` → `Post`, `user` → `post` 등 일관되게 치환 (파일명·패키지·클래스명 동기화)  
3. `UserMapper.java` 복사본을 새 이름의 Mapper 인터페이스로 수정  
4. `mappers/UserMapper.xml`을 복사해 `mappers/PostMapper.xml`로 두고 `namespace`, SQL, 컬럼명을 테이블에 맞게 수정  
5. **Entity 필드·DTO·Service 로직**을 실제 비즈니스에 맞게 수정 (유니크 검사 등은 도메인마다 다름)  
6. MariaDB에 테이블 추가 (`schema.sql`에도 `CREATE TABLE`을 기록해 두면 다른 환경 세팅에 유리)  
7. 애플리케이션 재기동 후 Swagger에서 새 API 확인  

실수하기 쉬운 부분: **Mapper XML의 `namespace`**, **인터페이스명과 파일명**, **복붙 후 남은 `User`/`UserRepository` 같은 이전 이름**.

## 테스트

```powershell
.\gradlew.bat test
```

경로에 한글 등 **비 ASCII 문자**가 있으면 Windows에서 위 명령이 실패할 수 있습니다. 그때는 [`gradle.properties`](gradle.properties) 주석의 **SUBST** 방법을 쓰거나, 프로젝트를 ASCII-only 경로에 두세요.

## GitHub / 배포 시 참고

- 커밋에 `.env` 포함 금지  
- 배포 환경에서는 DB URL·계정을 환경 변수 또는 시크릿으로 주입  
- 프론트는 Vercel 등, 백엔드는 별도 호스팅(EC2, 클라우드 VM 등)에 두는 경우가 많습니다. 이 템플릿은 JAR 실행형 Spring Boot를 가정합니다.

## 라이선스

템플릿 용도로 자유롭게 수정해 사용하세요.
