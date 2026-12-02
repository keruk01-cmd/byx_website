# BYX GRID Round Bold 적용 · 2026-12-02

사용자가 BYX GRID Round Bold와 슬롯머신 로고·프로젝트 이름·메뉴 적용 및 웹 배포를 지정했습니다. 이 범위에서 기존 Anton 유지 지시를 갱신합니다.

## 변경

- `byx-font/font-releases/BYX-GRID-21/Round/web/BYXGRIDRound-Bold.woff2` v1.002를 `index.html`에 base64로 내장했습니다. 원본 464,816바이트이며 추가 다운로드·런타임·빌드 단계는 없습니다.
- 로고, 데스크톱 메뉴와 반전 글자 레이어, 모바일 메뉴, 프로젝트 GRID/INDEX 이름과 상세 제목에 실제 700 굵기를 적용합니다. 가짜 굵기를 사용하지 않습니다.
- 긴 상세 제목은 줄바꿈을 허용하고 행간을 1.12로 조정합니다. 슬롯의 폭 맞춤·회전·착지·밑줄·optical 보정은 기존 코드를 사용합니다.
- 한글은 해당 패키지에 포함된 LINE Seed KR Bold입니다. SUIT 본문과 다른 제목, ABOUT 애니메이션, 가이드, CMS와 운영 설정은 기존 상태입니다.
- 재배포용 저작권 안내와 OFL 전문은 `LICENSE-BYX-GRID.txt`에 포함했습니다.

## 검증

- `tests/grid-font.cjs`: 1440/1024/881/390/320px, 웹폰트 로딩·700 굵기, 긴 슬롯 단어 맞춤, 연속 클릭/착지, 양쪽 메뉴, GRID/INDEX, 긴 한영 상세 제목, 가로 넘침, 모션 감소.
- 기존 `tests/site-regression.cjs`: 2560/1920/1440/390/320px × 10개 라우트와 데모 CMS·이미지·날짜·정렬·무한 스크롤 등 통과. 실행 오류 0건.
- 테스트는 Supabase 설정과 외부 SDK를 제거한 메모리 사본으로 실행했습니다. 이번 결과와 화면은 `test-results/font-rollout/`에 보관하며 과거 검사 산출물을 덮어쓰지 않습니다.
- JavaScript와 스타일 이외 HTML 동일성 및 구문 검사를 통과했습니다. Vercel 설정은 변경하지 않았습니다.
- 실제 iPhone, Safari/Firefox, 운영 관리자 로그인·쓰기 왕복은 미검증입니다.

## 운영 배포

- [PR #25](https://github.com/keruk01-cmd/byx_website/pull/25) 병합 완료. 검증 소스 `3ed76c9`, 운영 main `2c90d75`.
- [운영 사이트](https://byx-website.vercel.app/#/)에 기존 Vercel 흐름으로 배포했습니다. 병합 HTML blob과 로컬 검증 HTML blob이 동일합니다.
- 2026-12-02 14:36 KST `check-deployment.cjs --check-only`: `/`, `/index.html`, `/admin`, `/admin/`, `/guidelines`, `/guidelines/buttons` 모두 HTTP 200 및 HTML 해시 일치. 가이드 API의 26개 문서와 URL 접근 모드 보존 확인.
- 운영 CMS 쓰기·DB·Storage 정책 변경은 수행하지 않았습니다.
