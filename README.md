# yarnhouse-web

Yarn House 앱의 웹 페이지 (2026-12-06, sayclip-web 틀을 복사해 만듦).

- `/privacy` — 개인정보 처리방침 (AdMob 동의 메시지·스토어에 넣는 주소)
- `/support` — 고객 지원 (App Store Connect 지원 주소)
- `/app-ads.txt` — AdMob 판매자 확인 (`public/app-ads.txt`)

```bash
npm install
npm run dev   # http://localhost:3000
npm run build
```

배포는 Vercel 등에 이 폴더를 연결 (sayclip-web 과 같은 방식).
