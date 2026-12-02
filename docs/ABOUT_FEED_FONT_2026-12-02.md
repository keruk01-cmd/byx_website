# ABOUT·DREAM WITH US·FEED 폰트 확장 · 2026-12-02

사용자의 후속 요청에 따라 기존 BYX GRID Round Bold를 다음 영역에도 적용했습니다.

- ABOUT 첫 화면 POSSIBILITIES / BY X, 소개·챕터·단계 제목, Variable X / eXperience, People 제목·구성원 이름과 프로필 이름.
- LET'S DREAM IT!과 ABOUT/CONTACT의 DREAM WITH US 버튼.
- FEED 대표 글·아카이브 제목, 연결되는 글 상세와 기존 NEWS/BLOG 제목.

기존 내장 WOFF2와 대문자 기준 메트릭을 재사용합니다. 본문 SUIT, 데이터, HTML과 JavaScript는 변경하지 않았습니다. 영문 FEED 제목과 문의 버튼은 대문자로 표시하며 원본 값은 보존합니다. Variable X / eXperience의 표기는 유지하고, 넓어진 글자가 모바일에서 겹치지 않게 두 라벨의 크기를 조정했습니다. 프로젝트 제목 반복 이동에는 변경이 없습니다.

## 검증

- `tests/about-feed-font.cjs`: 1440/390/320px에서 실제 폰트·700 굵기, ABOUT 애니메이션 종료 후 제목의 상자 맞춤, X 라벨 간격, 본문 서체 보존, 문의 모달 열기/닫기, FEED와 CONTACT의 폭, 모션 감소를 확인했습니다. 오류 0건.
- 데스크톱 첫 화면·모바일 CTA/FEED 캡처를 직접 확인했습니다. 결과는 `test-results/about-font/`에 보관합니다.
- CSS 외 HTML/JavaScript 동일성과 diff 공백 검사를 확인했습니다.
- 실제 iPhone·Safari/Firefox·운영 CMS 쓰기와 문의 전송은 미검증입니다. 문의 모달 검사는 운영 연결을 제거한 메모리 데모로 수행했습니다.

- `site-regression.cjs`: 2560/1920/1440/390/320px × 10개 라우트와 데모 CMS·이미지·날짜·정렬·추가 로딩 검사 통과, 실행 오류 0건. 산출물은 `test-results/about-font/regression/`에 보관합니다.

## 운영 배포

- [PR #27](https://github.com/keruk01-cmd/byx_website/pull/27) 병합 완료. 검증 소스 `986a017`, 운영 main `22fc721`.
- [Vercel 배포](https://vercel.com/keruk01-cmds-projects/byx-website/2QYFt4W7UWmRjRMvJTBQhthHTcVU) 성공. 병합 HTML과 검증 HTML의 Git blob 일치.
- 2026-12-02 15:30 KST 운영 6개 경로 HTTP 200/최신 HTML 해시 일치, 가이드 API 26개 문서와 URL 접근 모드 보존 확인. 운영 CMS 쓰기는 수행하지 않았습니다.
