# POE2 입문 나침반

패스 오브 엑자일 2(1.0 / 패치 1.0.0.2) 한국어 입문 사이트. 외부 CDN·추적 스크립트 없이 정적 파일만으로 동작합니다.

공개 주소: https://kayapho-0.github.io/poe2-compass/

## 페이지

| 파일 | 내용 |
|---|---|
| `index.html` | 30초 직업·빌드 추천(4문항) → 결과 카드 + **1.0 실제 패시브 트리 지도**(GGG 공식 좌표·연결선, 단계별 금색 경로·번호) + 성장 로드맵, 직업 도감, 액트 생존 체크리스트. **단일 파일** 미니앱 겸용(외부 요청 0) |
| `starter-builds.html` | 1.0 스타터 티어(S/A/B/C), 전직 26종 표, 스타터 카드 16종 |
| `spirit-guide.html` | 정신력 100 획득처(액트1 +30 · 액트3 +30 · 액트5 +40), 점유 비용 30/60/100 |
| `act-survival.html` | 액트 막힘 3분 진단, 원소 저항 페널티, 액트별 영구 보상 |
| `about.html` | 사이트 소개 · 데이터 기준 · 제작 방식 |
| `privacy.html` | 개인정보처리방침(쿠키 · 로컬스토리지 · 애드센스 안내) |
| `404.html` | GitHub Pages 404 |
| `assets/site.css` | 서브페이지 공용 스타일(index.html은 자체 인라인 CSS) |

## 패시브 트리 데이터 (1.0 실제 좌표)

- 원본: **GGG 공식 패시브 트리 내보내기** `grindinggear/poe2-skilltree-export`, 태그 `1.0.0`(= 1.0 정식 출시 트리, 2026-12-11 공개). `data.json` 5.3MB.
- `index.html` 안에는 그 원본을 압축한 `window.POE2_TREE`가 들어 있습니다.
  - `nodes` — 본 트리 4,916개: `[id, 이름, x, y, 효과, 종류, group]` (종류: 0 일반 / 1 주요 / 2 키스톤 / 3 보석 홈 / 4 특화 / 5 클래스 시작)
  - `edges` — 5,922개 연결선(원본 `out`을 양방향으로 정리)
  - `classOverrides` + `overrides` — 클래스별로 이름·효과가 바뀌는 노드(예: 머서너리 시작가의 `Ricochet`). 게임에서 보이는 이름은 이 표를 적용한 값입니다.
  - 클래스 12종(마라우더·템플러 포함) 중 플레이 가능한 10종은 6개 시작 노드를 공유합니다(힘/민/지 조합).
- `window.POE2_PATHS` — 빌드 16종 중 **14종**의 찍는 순서. 각 단계(`stages`)마다 가이드의 구간 이름, 누적 포인트, 주요 패시브 `marks`(이름·포인트).
  - 순서 출처: `guides.craftman.dev`의 1.0 빌드 가이드(대부분 Maxroll 플래너의 allocation order를 1.0 트리에서 읽어 정리한 것). 예: 인필트레이터 덫 = Fubgun 레벨별 트리, 택티션 = cptngarbage Maxroll 플래너.
  - 노드 이름을 실제 트리 노드 id로 붙인 뒤, **연결선을 따라 최단 경로**로 포인트 순서를 계산했습니다. 가이드가 밝힌 총 포인트와 1~10p 차이가 날 수 있습니다(가이드는 여유 포인트로 작은 노드를 더 찍는 경우가 있음).
  - 검증되지 않은 2종(스미스 오브 키타바, 스톰위버 스파크)은 경로 대신 "경로 미검증" 안내와 시작 지점만 보여 줍니다.
  - 주력 스킬이 카드와 다른 가이드를 쓴 4종(차율라= Eclipse 단검, 마셜 아티스트= Storm Wave, 타이탄= Earthshatter·Sunder, 마스터 앳 암즈= Cyclone)은 패널 안에 그 사실을 명시합니다.
- 한글: 노드 이름은 뜻풀이(`POE2_KO.names`), 효과는 키스톤 38종 수기 번역 + 나머지는 용어 사전 기반 자동 요약(`POE2_KO.terms`). **게임 내 한글 표기와 다를 수 있으니** 영문 이름과 지도 위치를 기준으로 쓰세요(패널에도 표기).

### 데이터를 갱신할 때

`work/poe2/`의 스크립트를 씁니다(작업 폴더, 저장소에는 없음).

```sh
python3 build_tree.py      # data_1.0.0.json → tree-data.json (압축)
python3 build_paths.py     # builds_orders.py + tree-data.json → paths.json
python3 assemble.py        # index.orig.html(원본) + web/*.css|js + 위 데이터 → poe2-guide/index.html
```

## 원칙

- 기준 패치와 기준일을 항상 표시합니다(현재 1.0.0.2 / 2026-12-15).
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
