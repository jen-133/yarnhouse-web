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

배포: GitHub Pages (jen-133/yarnhouse-web, 공개 저장소). main 에 올리면 `.github/workflows/pages.yml` 이 정적 빌드(`out/`)를 배포.
주소: https://jen-133.github.io/yarnhouse-web/privacy/ · /support/
⚠ app-ads.txt 는 사이트 맨 위(도메인 루트)에 있어야 AdMob 이 읽는데, 여기선 /yarnhouse-web/ 아래라 안 읽힘 — 출시 전에 따로 해결.
