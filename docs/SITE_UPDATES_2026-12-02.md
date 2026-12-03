# 2026-12-02 작업 마무리

상태: BYX GRID Bold, 대문자 레이아웃, 프로젝트 제목 반복 이동과 ABOUT 제목 비례를 운영 반영했습니다. 이번 마무리는 Markdown 정리와 기존 작업 브랜치 푸시입니다.

## 최종 운영 기준

- [운영 사이트](https://byx-website.vercel.app/#/), [ABOUT](https://byx-website.vercel.app/#/about), [FEED](https://byx-website.vercel.app/#/feed).
- 운영 main `b6ab9af` / [PR #28](https://github.com/keruk01-cmd/byx_website/pull/28), 검증 소스 `8ef7fe0`. [Vercel 배포 성공](https://vercel.com/keruk01-cmds-projects/byx-website/9oaR4GoH3A5hdw4cuwgQA5gaUfen).
- 최종 폰트는 **네모 모서리 BYX GRID Bold 700 v1.002**입니다. Round는 중간 적용 이력입니다. `byx-font/font-releases/BYX-GRID-21/Regular/web/BYXGRID-Bold.woff2`의 Regular는 모서리 계열을 뜻하며 굵기 Regular가 아닙니다.
- 웹폰트 464,040바이트를 기존 단일 HTML에 내장했습니다. 별도 빌드·런타임 의존성은 없으며 한글은 패키지의 LINE Seed KR Bold, 본문은 기존 SUIT입니다. [라이선스](../LICENSE-BYX-GRID.txt).

## 화면과 동작

- 슬롯머신 로고·데스크톱/모바일 메뉴와 반전 글자 레이어·프로젝트 GRID/INDEX/상세 이름에 BYX GRID Bold를 적용합니다.
- ABOUT 첫 화면 POSSIBILITIES / BY X, 주요 소개·챕터·단계 제목, Variable X / eXperience, People 이름·프로필 제목, LET'S DREAM IT! 및 ABOUT/CONTACT의 DREAM WITH US에 같은 폰트를 사용합니다.
- FEED 대표 글·아카이브·연결되는 글 상세와 기존 NEWS/BLOG 제목도 적용합니다. 모든 본문과 브랜드 가이드 전체 폰트를 교체한 것은 아닙니다.
- 대문자와 한글 ink를 고려한 ascent 80% / descent 11%, line gap 0으로 하단 예약 여백을 줄였습니다. 슬롯 높이는 .96em이며 폭 맞춤·회전·착지·optical 보정을 보존합니다.
- 프로젝트 제목은 한 줄입니다. 넘치는 제목만 왼쪽으로 연속 반복하고 짧은 제목은 정지합니다. 사본 간 2em, 기본 32px/s, 최소 주기 8초입니다. 호버·포커스·화면 밖·숨은 탭에서는 멈추고, 모션 감소에서는 수동 가로 스크롤합니다. 사본은 스크린리더에서 제외합니다. 필터·추가 로딩·리사이즈 후 다시 측정하고 라우트 이탈 시 정리합니다.
- ABOUT 제목은 화면 가로 폭에 맞추고 흰 상자 높이를 .76em 행 높이와 패딩의 합으로 계산합니다. 기존 최대 폭 1200px과 고정 4.8:1 비율은 최종 사양이 아닙니다. 1440px 화면에서 상자는 폭 1352px / 높이 약 142px입니다. 글자 비례·무작위 재배열·BY/X 정렬·가로 화면 제한을 유지합니다.
- Nov 13의 일반 스크롤 Cover Flow/하단 반사·연속 포인터 메뉴, Nov 7의 즉시 필터/센서 제거, 기존 CMS·계정·문의·운영 콘텐츠는 유지합니다.

## 검증 이력과 한계

아래는 구현·배포 중 실제 수행한 검사입니다. 이번 Markdown 마무리에서 다시 실행한 것으로 간주하지 않습니다.

| 검사 | 수행 시점과 결과 |
|---|---|
| `grid-font.cjs` | 최종 네모 폰트 교체 후 1440/1024/881/390/320px 폰트·슬롯 회전/착지·메뉴·제목 검사 통과 |
| `project-title-loop.cjs` | 최종 네모 폰트 교체 후 1440/390/320px 이동·주기 연결·한 줄·필터/추가 로딩·모션 감소 통과 |
| `site-regression.cjs` | 최종 네모 폰트 교체 후, ABOUT 상자 비례 후속 수정 전 5개 폭 × 10개 라우트와 데모 CMS·이미지·날짜·정렬 등 통과 |
| `boxed-slot-title.cjs` | 최종 상자 비례 후 1440/390/320/2560/844px에서 재배열 중/완료 후 중앙·상자 맞춤·리사이즈·모션 감소 통과 |
| `about-feed-font.cjs` | 최종 상자 비례 후 1440/390/320px 폰트·상자 밀도/폭·X 라벨·CTA 모달·FEED·본문 보존 통과 |
| `check-deployment.cjs --check-only` | 15:44 KST 운영 6개 경로 HTTP 200/최종 HTML 해시 일치, 가이드 API 26개 문서/URL 접근 모드 확인 |

위 검사 실행 오류는 0건입니다. 최종 병합 HTML과 검증 HTML의 Git blob은 동일합니다. 로컬 검사는 운영 연결을 제거한 메모리 데모이며 운영 CMS·문의 전송·DB·Storage 쓰기는 수행하지 않았습니다. 실제 iPhone·Safari/Firefox·스크린리더·실제 관리자 전체 왕복은 미검증입니다.

화면·JSON은 로컬 무시 폴더 `test-results/font-rollout/`, `test-results/title-loop/`, `test-results/about-font/`, `test-results/square-font/regression/`에 있습니다. 일부 검사는 같은 경로를 재사용하므로 해당 폴더는 마지막 실행 결과입니다. GitHub 새 체크아웃에는 없으며 `tests/artifacts/`의 과거 결과와 혼동하지 않습니다. 테스트 도구도 로컬 `test-results/font-rollout/node_modules/playwright`를 사용했으며 런타임 의존성을 추가하지 않았습니다.

## 후속 작업 시작

1. 이 문서와 [최종 폰트·ABOUT 비례](BYX_GRID_SQUARE_2026-12-02.md), [제목 반복](PROJECT_TITLE_LOOP_2026-12-02.md)을 먼저 읽습니다.
2. `index.html`의 BYX GRID `@font-face`, 범위별 CSS, `projectTitleHTML()` / `bindProjectTitles()`, `bindAboutTitle()`을 확인합니다.
3. 아래 세부 기록 중 Round 표기와 상세 제목 줄바꿈은 당시 상태입니다: [초기 적용](BYX_GRID_FONT_2026-12-02.md), [ABOUT/FEED 확장](ABOUT_FEED_FONT_2026-12-02.md).
4. 새 폰트 패키지는 별도 로컬 원본입니다. 기존 내장 폰트와 라이선스를 보존하고 임의 재생성·서체 전체 교체를 하지 않습니다.

이번 문서 정리는 기존 `design/byx-brand-identitycodex` 브랜치에 커밋·푸시하며 main 재병합·운영 재배포는 수행하지 않습니다. Markdown 8개 파일의 변경 범위와 추가된 로컬 링크 14개·공백을 확인했고, 비 Markdown 추적 파일과 사용자 `.claude/`를 포함한 552개 파일의 SHA-256 불변을 확인했습니다.
