# BYX GRID Bold 네모 모서리로 교체 · 2026-12-02

사용자가 ROUND 대신 BYX GRID를 지정하여, 적용된 모든 BYX GRID Round Bold를 **BYX GRID Bold**로 교체했습니다. 이전 문서의 Round 표기는 당시 이력입니다.

- 원본: `byx-font/font-releases/BYX-GRID-21/Regular/web/BYXGRID-Bold.woff2`, v1.002, 464,040바이트. Regular 폴더는 네모 모서리 계열이며 굵기는 Bold 700입니다.
- 슬롯 로고·메뉴·프로젝트명·ABOUT 주요 제목·People·DREAM WITH US·FEED 제목의 적용 범위를 유지했습니다.
- 기존 대문자 메트릭·프로젝트 제목 반복·한글·본문 SUIT와 설정은 그대로입니다. 내장 웹폰트 파일과 CSS 패밀리 이름, 라이선스 머리말 및 폰트 검사 이름을 갱신했습니다.
- 폰트 교체 단계에서 내장 바이너리와 원본 WOFF2의 바이트 일치, 스타일 이외 HTML/JavaScript 동일성을 확인했습니다. 이후 아래 명시적 ABOUT 제목 수정으로 해당 CSS와 폭 측정 로직도 변경했습니다.
- `about-feed-font.cjs`와 `project-title-loop.cjs`: 1440/390/320px의 ABOUT/FEED/문의 버튼, 제목 폭·폰트·반복 연결·모션 감소·추가 로딩 통과. 데스크톱 ABOUT 및 모바일 FEED 캡처 확인.
- 실제 iPhone·Safari/Firefox·운영 CMS 쓰기는 미검증입니다.

## 후속: POSSIBILITIES와 흰 상자 비례

사용자가 새 폰트에서 POSSIBILITIES가 작고 흰 상자의 여백이 과도하다고 지적했습니다. 고정 4.8:1 상자에 글자를 맞추던 방식을 바꾸고, 사용 가능한 가로 폭에 글자를 맞춘 뒤 실제 대문자 높이에 상자를 맞춥니다. 글자 자체를 비균등 확대하지 않습니다.

- 1200px 최대 폭을 해제하여 1440px 화면에서 제목 폭은 1352px이 됩니다. 흰 상자 높이는 기존 250px에서 약 142px로 줄어듭니다.
- 제목 한 행의 높이는 .76em, 상자 높이는 해당 행과 기존 패딩의 합입니다. BY / X도 같은 폭과 글자 크기를 따릅니다.
- 글자 재배열·화면 중앙 정렬·가로 화면 제한·모션 감소·리사이즈를 유지합니다.
- 최종 `boxed-slot-title.cjs`: 1440/390/320/2560/844px(가로)에서 재배열 중/완료 후 상자 맞춤·중앙 정렬·비례·슬롯 회전/착지·모션 감소·리사이즈 통과, 오류 0건. 최종 ABOUT/FEED 검사도 재실행했습니다.
- 폰트 교체 단계의 `grid-font.cjs` 5개 폭, `site-regression.cjs` 5개 폭 × 10개 라우트/데모 CMS 검사도 통과했습니다. 전체 회귀 검사는 상자 비례 수정 전이며 해당 후속 변경은 위 제목 전용 검사로 검증했습니다.

## 운영 배포

- [PR #28](https://github.com/keruk01-cmd/byx_website/pull/28) 병합 완료. 검증 소스 `8ef7fe0`, 운영 main `b6ab9af`.
- [Vercel 배포](https://vercel.com/keruk01-cmds-projects/byx-website/9oaR4GoH3A5hdw4cuwgQA5gaUfen) 성공. 병합 HTML과 검증 HTML의 Git blob 일치.
- 2026-12-02 15:44 KST 운영 6개 경로 HTTP 200 및 최신 HTML 해시 일치, 가이드 API 26개 문서/URL 접근 모드 보존 확인. 운영 CMS 쓰기는 하지 않았습니다.
