# AGENTS.md

응급 AED 안내 로봇 **관리자 앱** — 인천국제공항 관제센터용 iPad 웹 대시보드.
심정지 감지 시 AED를 싣고 현장으로 이동하는 로봇들을 관제·출동 지휘하는 관리자 화면입니다.

## 핵심 원칙

- **순수 HTML/CSS/JS만 사용.** 프레임워크·빌드 도구·번들러·외부 의존성 **금지**.
- **GitHub Pages 정적 배포**가 목표. 어떤 빌드 단계도 없이 파일 그대로 서빙되어야 함.
- 타깃 디바이스는 **iPad(가로)**. 앱은 화면 안에서 iPad 목업 프레임으로 렌더됨.
- 스타일: **화이트+그레이 기반, 레드(#ff4628)를 유일한 포인트 컬러**로. 그라데이션 허용.

## 파일 구조

```
fin/
├── index.html          앱 셸: iPad 목업 프레임 + 로그인 + 사이드바 + 헤더
├── css/style.css       전체 디자인 시스템 (CSS 변수 기반)
├── js/data.js          window.DB — 목업 데이터 (전역 객체)
├── js/app.js           라우터 + 7개 화면 렌더링 + 모달 + 응급 시뮬레이션 (IIFE)
├── video/cctv.mp4      카메라 모달(openCamera)에서 재생하는 CCTV 영상 (로컬 정적 파일)
├── video/robot-pov.mp4 응급 화면 CCTV 피드(e-cctv)에서 재생하는 로봇 1인칭 시점 영상 (AI 생성 · 15초)
├── .claude/launch.json 로컬 프리뷰 서버 설정 (npx http-server)
└── AGENTS.md           이 파일
```

## 실행 / 프리뷰

- **바로 보기**: `index.html` 더블클릭 — 로컬 파일(file://)로도 완전히 동작함.
- **로컬 서버**: `npx http-server -c-1` (`.claude/launch.json`에 설정, `autoPort`로 5173 점유 시 자동 포트 할당). Python은 이 환경에 없음 → `npx` 사용.
- 데모 로그인 계정이 폼에 미리 채워져 있어 **로그인 버튼만 누르면** 진입.

## 아키텍처

### 라우팅
- 해시 라우터 아님. `go(id)` 함수가 화면을 전환하고 `#view`에 HTML을 렌더.
- `ROUTES` 배열이 사이드바 네비게이션과 화면 매핑을 정의.
- 6개 화면: `map`(실내지도) · `emergency`(응급출동) · `robot`(로봇점검) · `kit`(AED키트) · `notif`(알림) · `settings`(설정). 알림/설정은 좌측 사이드바로 진입(헤더에는 검색 아이콘만 있음).

### 상태
- `state` 객체 하나로 관리 (현재 화면, 선택된 출국장/로봇, 설정 토글, 응급 시뮬레이션 상태).
- `js/app.js` 전체가 하나의 IIFE. 화면 렌더 함수(`renderMap`, `renderEmergency`, …)가 문자열 템플릿으로 HTML을 만들고 이벤트를 바인딩.

### 데이터
- `window.DB` (`js/data.js`)에 목업 데이터: `halls`(출국장별 로봇 배치), `robots`, `kits`, `notifications`, `dispatchLog`(진행 중 출동 타임라인), `dispatchHistory`(최근 출동 기록). 실제 백엔드 없음.

### 화면별 특이사항
- **헤더**: 좌측 메뉴 토글 + 화면 제목, 우측에 `날짜·시각(한 줄)` + 검색 아이콘 버튼(`#btnSearch`, UI만 배치 · 동작 미연결). 알림/설정 아이콘은 제거됨.
- **로봇 점검**(`renderRobot`): 상태 필터 탭(전체/정상/출동중/점검필요/복귀중 · `state.robotFilter`) + 간단 카드(`robotCard`) 목록. 카드 클릭 → 상세 점검 모달(`openRobotDetail`). AED 준비 여부는 `DB.kits`로 판정. (기존 `robotTile`·통계 카드는 제거됨)
- **실내 지도**(`buildMapSVG`): 로봇·도크·응급 마커에 더해 **AED 스테이션**(녹색 십자) 마커. 지도 우상단 플로팅 아이콘(`.map-tools`: 새로고침·확대), 확대는 큰 지도 모달. 로봇 카드의 `카메라` 버튼 → `openCamera` 모달은 `video/cctv.mp4`를 `<video autoplay loop muted playsinline>`로 재생(`.cam-feed .cam-video`, `object-fit:cover`), REC·스캔 오버레이는 그 위에 유지. 상대경로라 `file://`·GH Pages 모두 동작. (응급 화면의 `카메라` 버튼도 같은 모달 공유)
- **응급 출동**(`renderEmergency`): 대기(idle) 시에만 배너 + `최근 출동 기록`(`dispatchHistory`) 표시 — 시뮬레이션 진행 중엔 기록 숨김(`${active ? "" : dispatchHistoryCard()}`). 시뮬레이션 진입 시 `.emg-grid`(2열)는 **명시적 행/열 배치**의 CSS 그리드 — 행1: `.e-cctv`(좌)·`.e-detect`(우), 행2: `.e-left-stack`(좌)·`.e-approve`(우). 상단 행(CCTV·감지정보)을 `align-self:stretch`로 **같은 높이**로 맞춰 행2(진행률↔승인)가 **행끼리 정렬**됨. CCTV는 `.e-cctv .cctv{min-height:100%}`로 늘어난 행 높이를 채움(`aspect-ratio:16/10`은 최소값, `preserveAspectRatio=slice`로 크롭). **대응 타임라인**은 `.e-left-stack`(플렉스 컬럼) 안에서 **출동 진행률 바로 아래**에 위치 — 승인 카드 높이에 묶이지 않도록 별도 스택으로 두어 진행률과의 간격을 항상 `var(--gap)`로 유지(그리드 행에 직접 넣으면 옆 승인 카드 높이만큼 빈 공간이 벌어짐). 타임라인은 컴팩트 스타일(`.emg-timeline` 전용 규칙) + `renderTimeline`에서 `slice(-3)`으로 **최근 3건만 간략** 표시. 카드 간격은 grid/flex `gap` 모두 `var(--gap)`(22px)로 균일. 좁은 폭에선 미디어쿼리(`max-width:1080px`)가 단일 열로 폴백하며 `.emg-grid > *`의 명시 배치를 자동 해제. (과거 독립 플렉스 컬럼 `.emg-col`은 행 정렬이 안 돼 폐기됨)

### iPad 목업
- `index.html`의 `.stage > .device-scaler > .ipad > .ipad__screen` 구조가 기기 프레임.
- 하단 인라인 스크립트가 브라우저 창 크기에 맞춰 기기를 `transform: scale()`로 자동 축소/확대.
- `#login`, `#app`, `#modalRoot`, `#toastWrap`이 모두 `.ipad__screen` 안에 있어 모달/토스트가 기기 화면 안으로 갇힘 (`.modal-back`은 `position:absolute`).

## 디자인 시스템 규칙 (`css/style.css`)

**색상·간격은 CSS 변수로 통일. 하드코딩 대신 변수를 쓸 것.**

| 변수 | 값 | 용도 |
|---|---|---|
| `--bg` | `#ffffff` | 기본 배경 |
| `--ink` | `#202020` | 텍스트 |
| `--accent` | `#ff4628` | 포인트(레드) |
| `--pad` | `24px` | 카드 안쪽 여백 |
| `--gap` | `22px` | 카드/섹션 사이 간격 |
| `--sidebar-w` | `244px` (접힘 `74px`) | 사이드바 폭 |
| `--header-h` | `80px` | 헤더 높이 |
| `--page-pad` | `28px` | 페이지 바깥 여백(헤더·콘텐츠 공통) |

- 페이지 바깥 여백은 `var(--page-pad)`로 헤더·콘텐츠가 공유 → 사이드바를 접거나 펴도 좌우 여백이 항상 동일.
- 사이드바 접기/펴기는 **전 요소가 한 동작으로 미끄러지도록** 통일된 전환(`--sb-dur`·`--sb-ease`) 사용. 브랜드 텍스트·메뉴 라벨·하단 프로필은 `display:none` **금지**(툭 끊김) → `max-width`+`opacity` 전환으로 접고, 아이콘 중앙 정렬은 `justify-content` 점프 대신 **좌우 `padding` 전환**으로 미끄러뜨림. `.main`은 flex라 폭 변화를 같은 레이아웃 패스에서 그대로 따라감.
- 사이드바는 **라이트 테마**(흰 배경 + 그레이 보더), 활성 메뉴만 레드 그라데이션.
- 카드 사이 간격을 조정할 땐 `--gap` 하나만 바꾸면 전 화면에 반영됨. 새 레이아웃 gap은 `16px` 등으로 하드코딩하지 말고 `var(--gap)` 사용.

## ⚠️ 주의: SVG 아이콘 크기 버그 (반복 발생함)

아이콘은 `svg(pathString)` 헬퍼로 만들며, **width/height 속성이 없다.**
→ CSS로 크기를 지정하지 않으면 브라우저 기본값 **300×150px로 부풀어 레이아웃을 덮어버림.**

새 아이콘을 배치할 때는 **반드시 컨테이너에 svg 크기 규칙을 추가**할 것:

```css
.my-badge svg { width: 16px; height: 16px; }
```

과거에 `.cctv .analyze`, `.modal__head b`, `.modal__head .x`에서 이 버그가 실제로 터졌음. 이후 추가된 `.header__search`, `.map-tool`, `.dsp-ico`, `.rob-item`(`.ri-ava`/`.ri-loc`/`.ri-meta`/`.ri-arrow`)도 모두 svg 크기 규칙을 동반함. 새 컴포넌트에 아이콘을 넣으면 항상 크기 CSS를 함께 추가.

## 작업 시 체크리스트

- [ ] 의존성 추가 금지 — 순수 HTML/CSS/JS 유지.
- [ ] 새 아이콘 → svg 크기 CSS 동반.
- [ ] 간격은 `var(--gap)` / `var(--pad)` 사용, 하드코딩 지양.
- [ ] 색상은 화이트+그레이+레드 팔레트 유지.
- [ ] 변경 후 `#view` 렌더와 콘솔 에러 0건 확인 (로그인 → 각 화면 순회).
- [ ] `file://`로 열어도 동작하는지 유지 (GH Pages 호환).

## 배포

이 폴더를 GitHub 저장소에 push → Settings → Pages에서 브랜치 지정하면 끝. 빌드 불필요.
