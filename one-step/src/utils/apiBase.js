// 백엔드 주소. 배포 때는 빌드 환경변수 VITE_API_BASE_URL 로 넣는다. (끝에 / 없이)
// - 값이 없으면(undefined) 로컬 개발용 http://localhost:8080
// - 빈 문자열("")이면 같은 주소의 /api 로 요청한다 (docker compose: nginx가 백엔드로 넘겨줌)
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";
