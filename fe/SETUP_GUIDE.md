# FE 템플릿 — 시작

최소 구성입니다. MSW·단위 테스트는 넣지 않았습니다. 필요해지면 그때 추가하면 됩니다.

```bash
cd fe
pnpm install
pnpm dev
```

`.env.example`을 복사해 **`.env.local`**을 만들고 `NEXT_PUBLIC_API_URL`을 넣습니다 (예: `http://localhost:8080/api`).  
**저장 후 `pnpm dev`를 한 번 끄고 다시 켜야** Next가 값을 읽습니다.


| 경로 | 역할 |
|------|------|
| `src/shared/ui/` | 공통 UI |
| `src/shared/api/client.ts` | `fetch` 래퍼 (Spring `ApiResponse` 언랩) |
| `/playground` | User API 연동 예시 |

CI: `fe/.github/workflows/actions.yml` → `pnpm run build`

## 자주 하는 실수

- **`NEXT_PUBLIC_API_URL` 없음** → 요청이 `localhost:3000`으로만 가서 404. `.env.local` 저장 후 **dev 서버 재시작**.  
- **CORS** → `be/.env`의 `CORS_ALLOWED_ORIGINS`에 `http://localhost:3000` 포함 여부 확인.
