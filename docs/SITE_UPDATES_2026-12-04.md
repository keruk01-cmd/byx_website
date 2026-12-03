# 2026-12-04 작업 마무리

상태: 관리자 입력 개선, 원본 비율 Cover Flow, 이미지 확대·목록 끝 반동 및 이미지 우클릭 제한까지 운영 반영했습니다. 이번 마무리는 Markdown 정리와 기존 작업 브랜치 푸시입니다.

## 운영 기준

- [운영 사이트](https://byx-website.vercel.app/), [관리자](https://byx-website.vercel.app/admin).
- 최종 운영 main `04f17cf` / [PR #31](https://github.com/keruk01-cmd/byx_website/pull/31), 검증 소스 `fb0696c`.
- [최종 Vercel 배포](https://vercel.com/keruk01-cmds-projects/byx-website/CpFdXfJ148tEA4tuLYKSPXxnp2T7) 성공. 2026-12-04 01:47 KST 운영 6개 경로 HTTP 200·최신 HTML SHA-256 일치, 가이드 API 26개 문서·URL 접근 모드 보존 확인.
- 앞선 관리자 개선은 [PR #29](https://github.com/keruk01-cmd/byx_website/pull/29)/main `7621bdd`(검증 `6f5b248`), 확대·반동은 [PR #30](https://github.com/keruk01-cmd/byx_website/pull/30)/main `2d5cf2b`(검증 `acb55e6`)입니다.

## 최종 화면과 동작

- ADMIN 제목·탭·콘텐츠명·버튼도 기존 내장 **BYX GRID Bold 네모 모서리**를 사용합니다. 입력값과 본문은 SUIT입니다. 기존 공개 폰트·슬롯·긴 프로젝트명 반복은 유지합니다.
- 새 프로젝트: 클릭 시 Kakao 주소 검색을 불러와 `loc`에 입력하고, 지도 선택/직접 입력도 유지합니다. 새 주소는 이전 좌표를 해제하며 검색 자체로 좌표를 생성하지 않습니다. 프로젝트코드는 현재 연도 두 자리+미사용 순번을 제안하고 직접 수정할 수 있습니다.
- 시작/종료 날짜는 각각 텍스트 한 칸과 달력 아이콘으로 표시합니다. 연도·연월·일 입력, `year`/`month` 동기화와 추가 열 누락 안내는 유지합니다. 참여자는 역할·이름 입력과 +/− 버튼을 사용하며 기존 `역할 | 이름` 줄 형식으로 저장합니다.
- PROJECT/FEED 관리자 카드 본문·사진 클릭 또는 카드 포커스 Enter/Space로 편집합니다. 삭제 버튼은 분리합니다.
- ABOUT 인물 프로필 사진을 원본 비율로 전체 표시합니다. 관리자 사진도 자르지 않으며 인물 카드 열 수는 데스크톱 4열, 1100px 이하 2열, 700px 이하 1열입니다.
- Cover Flow 표면과 반사는 각 이미지의 실제 비율에 맞춥니다. 가운데 이미지 클릭 또는 레일 Enter/Space로 확대하고, 옆 이미지는 먼저 가운데로 이동합니다. 휠·핀치·+/−로 최대 6배, 드래그로 이동합니다. 맞춤 크기 62% 미만 축소·바깥 클릭·Esc·닫기 버튼으로 종료하고 스크롤/포커스를 복원합니다.
- WORKS GRID/INDEX는 일반 스크롤을 유지하며 상하단을 넘겨 밀 때 최대 88px 저항과 스프링 복귀를 적용합니다. 추가 로딩이 남은 하단·필터 모달·모션 감소에서는 반동을 시작하지 않습니다.
- 우클릭 제한은 프로젝트 이미지 갤러리·확대 화면 범위입니다. 이미지 드래그 방지와 지원 브라우저의 touch-callout 제한을 유지합니다. **소스 숨김이나 자동 스크랩 차단을 보장하지 않습니다.** HTML·이미지 URL은 브라우저에 전달됩니다.
- 단일 HTML, 설정·인증·Supabase 기존 데이터 모델·업로드·Vercel rewrite·가이드, 일반 스크롤과 하단 반사를 보존했습니다. 운영 데이터 쓰기·DB 변경은 하지 않았습니다.

## 검증 이력과 한계

아래는 구현·배포 중 실제 수행한 검사입니다. 이번 문서 정리에서 다시 수행한 검사로 간주하지 않습니다.

| 검사 | 실제 확인 범위 |
|---|---|
| `admin-project-refinements.cjs` | 1440/390/320px ADMIN 폰트·입력·주소 응답 대역·데모 저장 왕복·카드 편집·인물 배치·혼합 이미지 비율 |
| `project-zoom-edge.cjs` | 1440/390/320px 클릭 확대·드래그·휠/모의 핀치 종료·바깥 클릭·Esc·이탈 정리·GRID/INDEX 반동·모션 감소 |
| `coverflow-momentum.cjs` | 1440/390/320/844px 관성·이웃 클릭·키보드·트랙패드/모의 터치·리사이즈·이탈 정리 |
| `site-regression.cjs` | 5개 폭 × 10개 라우트와 데모 CMS·이미지·날짜·지도·정렬·필터·추가 로딩 |
| 우클릭 후속 검사 | 로컬 `check-project-context.cjs`로 3개 폭 갤러리/확대 화면 `contextmenu` 취소 및 확대/반동 회귀 |
| `check-deployment.cjs --check-only` | 01:22 / 01:43 / 01:47 KST 각각 배포 버전의 6개 경로와 가이드 API |

검사 실행 오류 0건. 전체 회귀/관성 검사는 확대·반동 단계, 마지막 우클릭 제한은 후속 전용 검사로 확인했습니다. 주소 검색 실제 서비스 왕복·운영 관리자 저장/업로드·실제 iPhone·Safari/Firefox·스크린리더·실제 트랙패드/멀티터치 체감은 미검증입니다. 프로젝트코드 동시 사용자 중복 방지를 위한 서버 제약을 추가하지 않았습니다.

화면·JSON·로컬 실행 보조 파일은 무시 폴더 `test-results/admin-refinements/`, `test-results/project-zoom-edge/`, `test-results/check-project-context.cjs` 등에 있습니다. 같은 경로를 재사용한 결과는 마지막 실행 기준이며 GitHub 새 체크아웃에는 없습니다. 과거 `tests/artifacts/`와 구분합니다. Playwright는 기존 로컬 `test-results/font-rollout/node_modules/playwright`를 사용했고 런타임 패키지·빌드는 추가하지 않았습니다.

## 다음 작업

1. 이 문서와 [관리자·입력·비율](ADMIN_PROJECT_REFINEMENTS_2026-12-04.md), [확대·반동·우클릭 제한](PROJECT_ZOOM_EDGE_2026-12-04.md)을 먼저 읽습니다.
2. `index.html`의 `projectDateFields`, `nextProjectCode`, `searchProjectAddress`, `bindProjectPeople`, `bindWorksEdge`, `bindProjectZoom`, `bindProjectGallery` 및 ADMIN CSS를 확인합니다.
3. 기존 [폰트·상자 비례](BYX_GRID_SQUARE_2026-12-02.md), [반복 제목](PROJECT_TITLE_LOOP_2026-12-02.md), [일반 스크롤/반사](PROJECT_REFLECTION_FLOW_2026-11-13.md), [연속 메뉴](NAV_POINTER_SPRING_2026-11-13.md)를 유지합니다.
4. 실제 주소 검색과 모바일 제스처·길게 누르기는 위 미검증 범위로 남깁니다. 우클릭 제한을 인증·접근 제어의 대체물로 설명하지 않습니다.

이번 마무리는 Markdown만 기존 `design/byx-brand-identitycodex` 브랜치에 커밋·푸시합니다. main 재병합·운영 재배포는 하지 않습니다. 비 Markdown 추적 파일과 사용자 `.claude/`를 포함한 554개 파일의 SHA-256으로 변경 전후 보존을 확인합니다.
