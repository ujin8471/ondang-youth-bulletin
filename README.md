# 청소년부 주보 관리 웹앱

Vite와 React로 만든 청소년부 주보 관리 데모입니다.

## 실행

```bash
npm install
npm run dev
```

## Supabase 연결

1. `.env.example`을 `.env.local`로 복사합니다.
2. Supabase 프로젝트 URL과 anon 공개 키를 입력합니다.
3. Supabase에 `members`, `bulletins`, `assignments` 테이블을 준비합니다.

현재 Supabase 키가 없으면 브라우저 `localStorage`에 데이터를 저장합니다. 키를 설정하면 `src/supabase.js`의 REST 어댑터를 사용할 수 있습니다.
