# POE2 입문 나침반

패스 오브 엑자일 2(1.0 / 패치 1.0.1 Hotfix 8) 입문 사이트. **한국어 · English · 日本語 · 简体中文** 4개 언어. 외부 CDN·추적 스크립트 없이 정적 파일만으로 동작합니다.

공개 주소: https://poe2-compass.pages.dev/

## 페이지

| 파일 | 내용 |
|---|---|
| `index.html` | **1.0 대시보드 허브**(KPI 바·래더 점유율 차트·도구 카드·S 빌드·업데이트 로그) + 30초 직업·빌드 추천(4문항) → 결과 카드 + **1.0 실제 패시브 트리 지도**(GGG 공식 좌표·연결선, 단계별 금색 경로·번호) + 성장 로드맵, 직업 도감, 액트 생존 체크리스트. **단일 파일** 미니앱 겸용(외부 요청 0) |
| `starter-builds.html` | 1.0 스타터 티어(S/A/B/C), 전직 26종 표, 스타터 카드 16종 |
| `spirit-guide.html` | 정신력 100 획득처(액트1 +30 · 액트3 +30 · 액트5 +40), 점유 비용 30/60/100 |
| `act-survival.html` | 액트 막힘 3분 진단, 원소 저항 페널티, 액트별 영구 보상 |
| `currency-crafting.html` | 1.0 화폐·크래프팅 입문 — 오브별 1.0 효과와 캠페인 사용 순서, 아껴야 할 오브, 룬·소켓·품질·에센스, 거래소 시세 확인 |
| `defense-calculator.html` | 저항·방어력 계산기 — 액트별 저항 페널티와 75%까지 부족 수치(입력값은 localStorage `poe2.def.v1`에 저장), 카오스 저항·방어도·회피·ES 조합 팁 |
| `pob-compare.html` | PoB2 빌드 비교기 — Path of Building 2 공유 코드(URL-safe Base64 + zlib) 두 개를 브라우저에서만 해독해 패시브 트리 차이·스킬 보조 젬·장비 슬롯을 비교, AI 질문용 요약 프롬프트 복사. 샘플 빌드 2개 내장 |
| `uniques-db.html` | 1.0 유니크 DB — 신규·개편·1.0.1 활성화 21종 검색·슬롯/패치 필터, 패치 변경 이력(1.0.1 Hotfix 8까지), 빌드별 추천, 가격 등급(2026-12-13 기준) |
| `campaign-guide.html` | 캠페인 1~6막 공략 — 액트별 영구 보상 체크리스트 28항목(localStorage, 홈과 공유)·진행률, 보스 팁, 레벨링 루틴 |
| `farming-guide.html` | 한국식 쌀먹 가이드 — 자본별 화폐 파밍 루트 12종 비교 탐색기(자본 칩·키워드 검색), 순수익·시간당 수익·ROI·손익분기 계산기와 런 기록 20건(localStorage `poe2.farm.calc.v1`·`poe2.farm.runs.v1`), 거래소 골드 수수료·가격·정산 팁, 흔한 함정 5, FAQ 6. canonical은 확장자 없는 `/farming-guide` |
| `endgame-progression.html` | 엔드게임 진입 & 아틀라스 진행 — 캠페인 직후 10분 점검, 첫 경로석과 티어업 순서, 6·8옵션 경로석·서판 운용, 정복자·세비라, 엔드게임 전직 5~8점, 흔한 실수 7, 첫 3일 로드맵, FAQ 7. canonical `/endgame-progression` |
| `build-mechanics-guide.html` | 전투·방어 메커니즘 해설 — 1.0 치명타 개편 이후 딜 구조(비치명타 91%), 피해 유형별 대응표, 저항·방어도·회피·ES 우선순위와 계산 예시, 보조 젬 연결 원칙, 패시브 트리 효율, 전환점 사례, 오해 5. canonical `/build-mechanics-guide` |
| `beginner-mistakes.html` | 입문자 실수 15선 — 10초 체크리스트, 캠페인·저항·정신력·화폐·거래·빌드·엔드게임 실수 15개를 증상→원인→해결 순서로, 번외 3, FAQ 6. canonical `/beginner-mistakes` |
| `ascendancy-trials.html` | 전직(어센던시) 시험 — 8점 로드맵, 세케마의 시련 명예·유물 세팅, 혼돈의 시련 디버프 선택, 전직 변경 |
| `about.html` | 사이트 소개 · 데이터 기준 · 데이터 검증 절차 4단계 · 편집 기준 · 업데이트 이력 · 정정/문의 안내 |
| `privacy.html` | 개인정보처리방침(로컬스토리지 저장 항목 · Google AdSense `ca-pub-8540178118395444` 쿠키와 거부 방법 · Cloudflare Pages·GitHub Pages 호스팅 접속 기록) · 최종 개정 2026-12-25 |
| `404.html` | 404 — `noindex,follow`, 광고 스크립트·canonical 제외 |
| `assets/site.css` | 서브페이지 공용 스타일(index.html은 자체 인라인 CSS) |
| `assets/lang.js` | 4개 언어 런타임 — `?lang=` → localStorage → 브라우저 언어 순으로 고르고, `data-i18n*` 자리를 채우며 `html lang`·title·OG·canonical을 맞춥니다 |
| `assets/i18n/<page>.js` | 페이지별 ko/en/ja/zh 문자열 (빌드 산출물) |
| `assets/pob-nodes.js` | PoB2 비교기용 1.0 주요 패시브 노드 id→이름·종류(1,605개) + 클래스·전직 4개 언어 표기 (공식 1.0.0 트리 데이터에서 생성) |
| `og.jpg` | OG/Twitter 카드 1200×630 |

## 크롤러·광고 품질

- 모든 페이지(404 제외)에 애드센스 로더(`ca-pub-8540178118395444`), canonical, hreflang 5종, FAQPage JSON-LD(FAQ가 있는 13페이지, 상위 8문항)가 들어 있습니다.
- canonical·hreflang·og:url·`sitemap.xml`은 Cloudflare Pages가 실제로 서빙하는 확장자 없는 URL(`https://poe2-compass.pages.dev/<page>`)로 통일했습니다(16 URL, lastmod 2026-12-31).
- `ads.txt`: `google.com, pub-8540178118395444, DIRECT, f08c47fec0942fa0`.
- 내부 내비게이션·본문 링크(`<a href>`)도 확장자 없는 URL(`./page`, 홈은 `./`)로 통일해 `.html` → 308 리다이렉트 홉을 없앴습니다(2026-12-28).
- 자매 사이트 푸터(`calc-moa`, `lookoutside-map`, `trollheim-guide`, `meshkit3d`, `itdod-map`)에서 이 사이트와 장문 가이드 3편으로 연결됩니다(2026-12-28).

## 4개 언어

- 전환: 우측 상단 `KO / EN / JA / 中文`. 선택은 `localStorage`(`poe2-lang`)에 남고 URL에는 `?lang=en` 형태로 반영됩니다.
- 번역 범위: 내비·헤더·푸터, 30초 진단(문항·결과 카드·성장 로드맵), 직업 도감, 생존 체크리스트 28항목, 패시브 트리 뷰어 UI(단계·노드 패널·안내), 가이드 13종 본문 전체(계산기·빌드 비교기·쌀먹 가이드 UI·결과 문구 포함), about·privacy, 모든 페이지 `<meta name="description">`. 계산기·비교기 결과 문구는 페이지 안 숨김 `data-i18n` 템플릿(`POE2.t(key, vars)`)을 씁니다.
- 패시브 노드 이름은 게임 표기 그대로 영문을 쓰고, 한국어에서만 뜻풀이를 덧붙입니다.
- `hreflang`(ko/en/ja/zh-Hans/x-default)은 모든 페이지 `<head>`와 `sitemap.xml`에 들어 있습니다.
- 번역 원본은 `work/poe2/i18n/`(추출·검수 스크립트 포함)에서 관리하고 `work/poe2/assemble.py`가 `index.html`에 인라인합니다(미니앱은 외부 요청이 없어야 하므로).

## 패시브 트리 데이터 (1.0 실제 좌표)

- 원본: **GGG 공식 패시브 트리 내보내기** `grindinggear/poe2-skilltree-export`, 태그 `1.0.0`(= 1.0 정식 출시 트리, 2026-12-11 공개). `data.json` 5.3MB.
- `index.html` 안에는 그 원본을 압축한 `window.POE2_TREE`가 들어 있습니다.
  - `nodes` — 본 트리 4,916개: `[id, 이름, x, y, 효과, 종류, group]` (종류: 0 일반 / 1 주요 / 2 키스톤 / 3 보석 홈 / 4 특화 / 5 클래스 시작)
  - `edges` — 5,922개 연결선(원본 `out`을 양방향으로 정리)
  - `classOverrides` + `overrides` — 클래스별로 이름·효과가 바뀌는 노드(예: 머서너리 시작가의 `Ricochet`). 게임에서 보이는 이름은 이 표를 적용한 값입니다.
  - 클래스 12종(마라우더·템플러 포함) 중 플레이 가능한 10종은 6개 시작 노드를 공유합니다(힘/민/지 조합).
- `window.POE2_PATHS` — 빌드 **16종 전부**의 찍는 순서(2026-12-16 16/16 완성). 각 단계(`stages`)마다 가이드의 구간 이름, 누적 포인트, 주요 패시브 `marks`(이름·포인트).
  - 순서 출처: `guides.craftman.dev`의 1.0 빌드 가이드(대부분 Maxroll 플래너의 allocation order를 1.0 트리에서 읽어 정리한 것). 예: 인필트레이터 덫 = Fubgun 레벨별 트리, 택티션 = cptngarbage Maxroll 플래너.
  - 노드 이름을 실제 트리 노드 id로 붙인 뒤, **연결선을 따라 최단 경로**로 포인트 순서를 계산했습니다. 가이드가 밝힌 총 포인트와 1~10p 차이가 날 수 있습니다(가이드는 여유 포인트로 작은 노드를 더 찍는 경우가 있음).
  - 스톰위버 스파크는 ninthskygames의 1.0 액트별 트리(animeprincess 가이드 계열)를 썼습니다. 엔드게임 구간만 가이드가 노드명을 주지 않아 인접 노드로 채웠고, 패널에 그 사실을 적습니다.
  - 주력 스킬이 카드와 다른 가이드를 쓴 4종(차율라= Eclipse 단검, 마셜 아티스트= Storm Wave, 타이탄= Earthshatter·Sunder, 마스터 앳 암즈= Cyclone)은 패널 안에 그 사실을 명시합니다.
- 한글: 노드 이름은 뜻풀이(`POE2_KO.names`), 효과는 키스톤 38종 수기 번역 + 나머지는 용어 사전 기반 자동 요약(`POE2_KO.terms`). **게임 내 한글 표기와 다를 수 있으니** 영문 이름과 지도 위치를 기준으로 쓰세요(패널에도 표기).

### 화면 (PC · 모바일)

- 폭 860px 이상에서 트리 패널은 결과 칸(600px)을 넘어 **최대 1360px(94vw)** 로 펼쳐지고, 왼쪽 트리 + 오른쪽 "이 단계에서 찍는 노드" 목록의 **2단**으로 놓입니다. 캔버스 높이는 `clamp(520px, 68vh, 760px)`, 검색창과 단계 탭은 한 줄입니다.
- 툴바의 ⛶ 또는 헤더의 **"크게 보기"** 버튼 → **95vw × 90vh 전체 화면 오버레이**(어두운 스크림). `Esc` · "닫기" · 스크림 클릭으로 돌아오고, 캔버스는 `resize()`로 새 크기에 맞춰 다시 그립니다. 오버레이 동안 패널은 `body`로 옮겨 뷰 전환 애니메이션의 `transform`에 `position:fixed` 기준이 잡히지 않게 합니다.
- 860px 미만(휴대폰)은 기존 세로 1단 배치 그대로입니다.

### 데이터를 갱신할 때

`work/poe2/`의 스크립트를 씁니다(작업 폴더, 저장소에는 없음).

```sh
python3 build_tree.py      # data_1.0.0.json → tree-data.json (압축)
python3 build_paths.py     # builds_orders.py + tree-data.json → paths.json
python3 assemble.py        # index.orig.html(원본) + web/*.css|js + 위 데이터 → poe2-guide/index.html
```

## 원칙

- 기준 패치와 기준일을 항상 표시합니다(현재 1.0.1 (Hotfix 8) / 기준일 2026-12-31).
- 확인되지 않은 수치는 쓰지 않습니다. 트리 좌표·연결선·노드 이름은 공식 데이터, 찍는 순서는 가이드 + 최단 경로 계산이며 그 사실을 화면에 적습니다.
- 티어리스트가 갈리면 갈린다고 적습니다.
- `index.html`은 미니앱과 오프라인 단일 파일 실행을 함께 지원해야 하므로 **외부 리소스를 추가하지 않습니다.**

## 배포

- `main` — 원본 소스. 사이트 파일은 항상 이 브랜치가 기준입니다.
- `gh-pages` — GitHub Pages가 실제로 서빙하는 브랜치(현재 Pages 소스: `gh-pages` / 루트). `main`을 고친 뒤 두 브랜치를 함께 밀면 배포됩니다.

```sh
git push origin main && git push origin main:gh-pages
```

저장소 Settings → Pages → Source를 `main` / `/`로 바꾸면 `main` 푸시만으로 배포됩니다. 루트에 `index.html`, `.nojekyll`이 있어야 하며, 사이트맵은 `sitemap.xml`입니다.

## 고지

비공식 팬 자료이며 Grinding Gear Games와 제휴하지 않습니다. 패시브 트리 데이터와 노드 아트의 권리는 GGG에 있습니다.
