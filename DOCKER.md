# Docker Compose로 실행하기

구성: `web`(React 빌드 + nginx) → `backend`(Spring Boot) → `db`(MySQL 8.4)
AI 호출은 Gemini API를 사용합니다.

## 실행

```bash
cp .env.example .env      # Windows cmd: copy .env.example .env
# .env 를 열어 GEMINI_API_KEY 와 DB_PASSWORD 를 채웁니다
docker compose up -d --build
```

접속: `http://localhost:8082` (포트는 `.env`의 `WEB_PORT`로 변경)

첫 실행 때는 백엔드가 DB가 준비될 때까지 기다린 뒤 Flyway로 테이블을 만듭니다.
이미지를 처음 빌드할 때 Maven/npm 패키지를 받느라 몇 분 걸릴 수 있습니다.

## 확인

```bash
docker compose ps
docker compose logs -f backend
```

## 설정 (.env)

| 변수 | 기본값 | 설명 |
| --- | --- | --- |
| `GEMINI_API_KEY` | (필수) | Gemini API 키 |
| `DB_PASSWORD` | `change-me-onestep` | MySQL root 비밀번호 |
| `WEB_PORT` | `8082` | 외부 접속 포트 |

## 종료 / 초기화

```bash
docker compose down        # 종료 (DB 데이터는 유지)
docker compose down -v     # 종료 + DB 데이터까지 삭제
```
