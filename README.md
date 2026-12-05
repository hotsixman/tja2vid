# tja2vid

TJA 채보와 음원을 넣으면 **태고 스타일 오토플레이 영상**을 만들어 주는 웹 앱입니다.
Svelte 5 + Vite로 만들었고, 모든 처리(채보 해석, 렌더링, 인코딩)는 브라우저 안에서 이루어집니다. 서버로 업로드되는 파일은 없습니다.

## 기능

- TJA 해석: `#BPMCHANGE`, `#SCROLL`, `#MEASURE`, `#DELAY`, `#GOGOSTART/END`, `#BARLINEON/OFF`, 분기(`#BRANCHSTART`, `#N/#E/#M`), 풍선(`BALLOON`, `BALLOONNOR/EXP/MAS`), 여러 난이도, `#START P1/P2`
- 인코딩 자동 감지 (BOM → UTF-8 → Shift_JIS), 수동 선택 가능 (EUC-KR/CP949, GB18030 등)
- 오토플레이 시뮬레이션: 판정, 콤보, 점수, 게이지, 연타/풍선 (연타 속도 조절)
- 화면: 노트 + 노트 아래 문구, 마디선, 판정, 폭발 이펙트, 날아가는 노트, 레인 플래시, 북 타격, 콤보, 점수, 난이도, 클리어 게이지와 혼, GOGO 타임, 연타/풍선 카운터, 배경, 댄서, 캐릭터, 곡 제목
- 플레이 전 곡 로딩 화면 (옵션, 길이 조절) — 니지이로 아케이드 영상에서 잰 타이밍대로 캐릭터·제목판·제목이 나오고, 스킨의 `Fade.png` 커튼이 열리며 플레이로 넘어갑니다
- 점수 랭크(粋·雅·極, 50만~만점, 단위 도장에서는 표시 안 함), 50·100콤보마다 콤보 두루마리, 제목 아래 장르 띠(텍스트·배경색·글자색 직접 설정, 기본은 TJA의 `GENRE:`)
- 마지막 노트 뒤 결과 연출: 클리어 / 풀콤보 / 동더풀콤보 (TJAPlayer3 `9_End` 형식, 결과 효과음 포함). 오토플레이는 항상 전량이라 기본값은 동더풀콤보이며 옵션에서 바꿀 수 있습니다
- 미리보기 오디오는 곡·음원·스킨이 바뀔 때만 자동으로 합성합니다. 설정을 바꾼 뒤에는 "오디오 다시 합성" 버튼으로 다시 합성합니다(영상 만들기는 항상 새로 합성). 단위 도장은 자동으로 합성하지 않고 "오디오 합성" 버튼을 눌렀을 때만 합칩니다
- 시간이 걸리는 작업(스킨·음원 불러오기, 오디오 준비, 영상 만들기) 중에는 진행 상황 창이 떠서 다른 조작을 막습니다
- 소리 크기는 [PeepoDrumKit-web](https://github.com/hotsixman/PeepoDrumKit-web)과 같게 맞춥니다: 전체에 0.75 마스터 볼륨을 걸고, 스킨의 동·캇 소리는 PeepoDrumKit-web의 `don.wav`/`ka.wav`와 같은 크기(가장 큰 50ms 구간의 RMS 기준)로 맞춘 뒤 타격음 볼륨을 곱합니다. 그래서 어떤 스킨을 써도 음악 100%·타격음 100%일 때의 음원·타격음 크기 비율이 PeepoDrumKit-web과 같습니다
- **🎚 음량 자동 맞춤** (버튼을 눌러야만 동작): 음원에서 소리가 큰 부분(400ms 구간 RMS의 상위 10%)을 재서 음악 볼륨을 맞추고, 타격음(동)은 그 크기의 65% 정도로 맞춥니다. 단위는 곡마다 음원 음량을 따로 맞춰 곡끼리 크기를 고릅니다. 볼륨은 100%를 넘을 수 있습니다
- 합성한 소리 전체에 피크 리미터(5ms 미리 보기, 80ms 복귀, 최대 0.98)를 걸어서 볼륨을 100% 넘게 올려도 소리가 깨지지 않습니다. 0.98을 넘는 순간만 살짝 줄입니다
- 음악·타격음 볼륨 기본값은 100%이고, TJA에 `SONGVOL`/`SEVOL`(%)이 있으면 불러올 때 그 값으로 맞춥니다
- 실시간 미리보기 (타격음 포함). 타격음은 OpenTaiko처럼 같은 종류(동/캇)의 새 타격이 오면 앞 소리를 끊어서, 빽빽한 구간에서도 겹쳐 깨지지 않습니다
- **60fps / 120fps** 선택, 720p ~ 4K 해상도, 화질 선택
- WebCodecs로 인코딩: MP4 (H.264 + AAC/Opus), 지원하지 않는 브라우저에서는 WebM (VP9 + Opus)
- 스킨 교체: zip 또는 폴더로 불러오기, 브라우저에 기본 스킨으로 기억
- **1P + 2P 동시 플레이**: "2P 난이도"에서 두 번째 코스를 고르면 같은 곡의 두 코스(예: 오니 + 우라, `#START P1`/`P2` 더블 채보)를 1P·2P로 한 화면에 그립니다. 2P 레인은 1P 레인 264px(1080p, 스킨의 `Game_Lane_Y` 두 번째 값이 있으면 그 값) 아래에 오고, 게이지·혼·캐릭터·콤보 말풍선처럼 1P 레인 위에 있는 것은 2P 레인 아래로 뒤집어 놓습니다(글자와 캐릭터는 바로 선 채로). 2P 북 패널은 니지이로처럼 위아래가 뒤집히고(점수·이름표·난이도 표시 위치가 반대), 연타·풍선 카운터와 점수 팝업도 2P 레인 아래에 나옵니다. 스킨에 2P 이미지(`6_Taiko/2P_Background.png`, `7_Gauge/2P.png`·`2P_Base.png`, `11_Balloon/Combo_2P.png`, `6_Taiko/Score_2P.png`)가 있으면 2P에 쓰고, 기본 스킨은 파란 패널·게이지를 씁니다. 화면 아래쪽은 2P의 윗배경이고, 댄서·푸터·몹은 그리지 않습니다. 두 사람의 타격음을 모두 합성하며, 단위 도장은 1인용입니다
- **단위 도장(段位道場)**: `COURSE:Dan` + `#NEXTSONG`으로 이어진 여러 곡을 한 영상으로 만듭니다. TJA와 함께 모든 곡의 음원(필요하면 `Dan_Plate.png`도)을 한꺼번에 선택하면 곡마다 음원을 자리에 맞춰 이어 붙입니다. 화면은 OpenTaiko의 `Dan_Cert`를 따릅니다:
  - `EXAM1~7` 과제 바(전체 과제 / 곡별 과제 1st·2nd·3rd 배지, 지난 곡 결과 미니 바)
  - 진행에 따른 색 변화(보통 → 근접 → 달성(분홍) → 금 달성(무지개)), 깜빡임, 숫자 튀어오름, 달성 실패 표시
  - 魂ゲージ 과제 탭과 단위용 혼 게이지, 곡 사이 막(닫힘 → 곡 제목 → 열림, 곡 사이 7.2초)
  - 단위 전용 로딩 화면 (니지이로 실기 영상 기준, 3.75초): 검은 화면에서 0.45초 페이드 인, `4_SongLoading/Bg_Dan.png`가 2.5초 동안 60px 올라가고 오른쪽 위에 단위 패. 곡 시간 0부터 0.47초 동안 검게 페이드 아웃, 막이 닫힌 게임 화면이 0.47초 동안 페이드 인
  - 제목 아래 판은 `13_GENRE/Songs.png`로 "N曲目 / M曲"을 표시합니다
  - 곡명 숨김(`#NEXTSONG`의 9번째 값 `true`, 단위 만들기에서는 "곡명 숨김"): 막이 열리며 가운데에 곡명이 뜰 때까지 오른쪽 위에 곡명을 표시하지 않습니다
  - 단위 패는 옵션에서 고릅니다: 자동(TJA `DANTICK`/`DANTICKCOLOR`), 단위 프리셋(五級~十段, 玄人·名人·超人·達人, 外伝 — 스킨의 `DanPlates.png`에서 그 단위 색 패를 골라 이름을 씁니다), 패 색만 고르기, 패 글자, 색, 영문 이름(예: TENTH DAN), 이미지(`Dan_Plate.png`), 표시 안 함
  - **단위 만들기**: 단위 TJA 없이 곡별 TJA와 음원을 넣고(넣은 순서 = 곡 순서, 곡마다 난이도·분기 선택), 조건(魂ゲージ·良·可·不可·スコア·連打·叩けた数·コンボ·精度, 以上/未満, 전체 또는 곡별 값)을 정하면 `#NEXTSONG`으로 이은 것과 같은 단위를 만듭니다. 곡 사이에서 이전 곡 음원이 남아 있으면 다음 막이 시작될 때 1초 동안 줄여 끕니다
  - 곡마다 막 효과음(`Sounds/Dan/Section_First`, `Section`)
  - 곡별 음량: 단위 옵션에서 곡마다 음원·효과음(타격음) 음량을 0~200%로 정합니다. 전체 음악/타격음 볼륨에 곱해집니다. 단위 만들기에 넣은 곡 TJA에 `SONGVOL`/`SEVOL`이 있으면 그 곡의 음량으로 들어갑니다
  - Nijiiro / TJAPlayer3 스킨의 `17_DanC`, `7_Gauge/1P_Dan*`, `6_Taiko/Dan_Background.png`, `5_Background/1`(단위 위 배경), `3_DaniSelect/DanPlates.png`, `4_SongLoading/Bg_Dan.png`를 씁니다. 기본 스킨에도 단위용 그래픽이 들어 있습니다

## 시작하기

```bash
npm install
npm run dev
```

브라우저에서 http://localhost:5173 을 열고 `.tja` 파일과 음원 파일을 함께 선택하거나 창에 끌어다 놓으면 됩니다.
여러 음원을 같이 넣으면 TJA의 `WAVE:` 값과 이름이 같은 파일을 고릅니다.

### 배포 (GitHub Pages)

`.github/workflows/deploy-pages.yml`이 `main`에 푸시될 때 테스트 → 빌드 → GitHub Pages 배포를 수행합니다.
처음 한 번은 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions**로 바꿔야 합니다.
`npm run build` 결과물(`dist/`)은 `base: './'` 이므로 어느 경로에 올려도 동작합니다.

### 브라우저 요구 사항

WebCodecs(`VideoEncoder`)와 `OffscreenCanvas`가 필요합니다. 최신 Chrome / Edge 를 권장합니다. 다른 브라우저는 WebCodecs 지원 범위(특히 오디오 인코더)에 따라 동작이 다를 수 있습니다.
결과 영상은 메모리에 모았다가 내려받으므로, 긴 곡을 4K/120fps로 뽑을 때는 메모리 사용량에 유의하세요.

## 스킨

### 기본 스킨 "Neon Night"

기본 스킨은 이 프로젝트의 오리지널 스킨입니다. 이미지·소리 파일 없이 **코드로 그려서** 만듭니다(`src/lib/skin/builtin.ts`). 타격음도 합성음입니다. 그래서 저장소와 배포본에는 제3자 에셋이 전혀 들어 있지 않습니다.

### 다른 스킨 불러오기

앱의 **스킨 zip 불러오기…** 또는 **스킨 폴더 불러오기…**로 스킨을 불러올 수 있습니다.
"불러온 zip을 이 브라우저의 기본 스킨으로 기억"을 켜 두면 zip이 브라우저(IndexedDB)에 저장되어 다음에 열 때도 그 스킨이 기본으로 쓰입니다. **기본 스킨으로**를 누르면 저장이 지워집니다.
스킨 파일은 브라우저 안에서만 쓰이며 어디에도 업로드되지 않습니다. 다른 사람이 만든 스킨은 그 스킨의 이용 조건을 지켜서 사용하세요.

zip/폴더 안의 스킨 루트(설정 파일이 있는 폴더)는 자동으로 찾으며, 다음 순서로 해석합니다.

1. **`skin.json`** — 기본 매니페스트 위에 덮어씁니다.
2. **OpenTaiko 형식** (`GameConfig.ini` + `SkinConfig.ini`, `Graphics/5_Game/...`) — 1P 좌표를 적용합니다.
3. **TJAPlayer3 형식** (`SkinConfig.ini`만 있는 옛 스킨, `#include` 지원) — OpenTaiko의 1280×720 기본값 위에 스킨 값을 적용하고, `5_Background/0/1P_Up_1st.png …` 배경과 `2_Dancer/<번호>/` 댄서도 자동으로 인식합니다. `Judge.png`는 60px(720p 기준) 행으로 나눕니다.

OpenTaiko / TJAPlayer3 형식에서는 다음도 자동으로 인식합니다.

- **폰트:** `Fonts/` 폴더(또는 스킨 루트)의 `.otf` / `.ttf` / `.woff2` 파일을 곡 제목과 로딩 화면에 사용합니다.
- **캐릭터:** `Graphics/5_Game/1_Chara/` 또는 `Graphics/11_Characters/<n>/` (+ `CharaConfig.txt`). Normal / Clear / GoGo 반복 동작과 `_Max`(게이지 MAX), 10콤보 · GOGO 시작 · 클리어 · 혼 MAX · 풍선 동작을 OpenTaiko 규칙대로 재생합니다.
- **로딩 화면:** `Graphics/4_SongLoading/Bg.png · Bg_Wait.png · Chara.png · Plate.png · Fade.png`와 `SongLoading_*` 좌표. 부제가 없을 때 제목을 내리는 양은 `SongLoading_Title_NoSubtitle_Offset`(기본 15, 720p 기준)로 바꿀 수 있습니다.
- **결과 연출:** `Graphics/5_Game/9_End/FullCombo/`, `DondaFullCombo/`(33ms/프레임), `Clear/Clear_L_*, Clear_R_*, Clear_Text*`(TJAPlayer3 클리어 연출)와 `Sounds/Clear.ogg`, `Full combo.ogg`, `Donda Full Combo.ogg`.
- **풍선 캐릭터 연출:** `Game_Chara_Balloon_Timer`(프레임당 ms)와 `Game_Chara_Balloon_FadeOut`을 따르며 BPM과 무관합니다.

### `skin.json` 예시

```json
{
  "id": "my-skin",
  "name": "My Skin",
  "resolution": [1920, 1080],
  "font": "fonts/MyFont.ttf",
  "images": {
    "notes": "notes.png",
    "laneBackground": "lane.png",
    "taikoBase": "drum.png"
  },
  "sounds": { "don": "sounds/don.wav", "ka": "sounds/ka.wav" },
  "layout": { "scrollField": [523, 286], "pxPer4Beats": 1440 },
  "background": {
    "color": "#000",
    "layers": [
      { "image": "bg/sky.png", "width": 1920, "height": 290, "tileX": true, "scrollX": 30 },
      { "image": "bg/sky_clear.png", "width": 1920, "height": 290, "tileX": true, "scrollX": 30, "show": "clear" },
      { "image": "bg/stage.png", "y": 540 }
    ]
  },
  "dancer": {
    "dir": "dancers",
    "folders": ["1", "2"],
    "config": { "count": 2, "x": [700, 1200], "y": [800, 800], "motion": [0, 1, 2, 1], "beat": 4, "gauge": [0, 50] }
  },
  "credits": "My Skin © me"
}
```

- 이미지 키 목록: `src/lib/skin/types.ts`의 `IMAGE_KEYS`. 레이아웃 필드: 같은 파일의 `SkinLayout`.
- `resolution`이 1920×1080이 아니면 레이아웃 기본값은 1280×720 기본값을 비율에 맞게 늘린 값입니다.
- 배경 레이어: `tileX/tileY`(반복), `scrollX/scrollY`(px/초), `bob`([진폭, 박자 주기]), `show`(`always`/`normal`/`clear` — 클리어 게이지 도달 시 교차 페이드), `opacity`.
- 댄서: 프레임은 `<dir>/<folder>/0.png, 1.png …`. `<dir>/DancerConfig.txt`가 있으면 그 값이 우선합니다. 모션은 BPM에 맞춰 `beat` 박자마다 한 바퀴 돕니다.
- 스프라이트 시트 규칙은 OpenTaiko와 같습니다 (예: `notes`는 13열 시트, `seNotes`는 12행, `judge`는 5행, 폭발은 7프레임 × 4행).

그리기 방식 자체를 바꾸고 싶다면 `FrameRenderer` 인터페이스(`render(ctx, songTimeMs)`)를 구현한 새 렌더러를 만들면 미리보기·내보내기에 그대로 연결됩니다.

## 구조

```
src/
  App.svelte                     UI (파일 입력, 옵션, 스킨, 내보내기)
  lib/components/Preview.svelte  캔버스 미리보기 + 오디오 재생
  lib/tja/                       TJA 디코딩/파싱 → 시간이 매겨진 노트, 마디선, GOGO 구간
  lib/sim/autoplay.ts            오토플레이 시뮬레이션 (타격, 판정, 콤보/점수/게이지 타임라인)
  lib/skin/builtin.ts            기본 스킨 "Neon Night" (코드로 생성)
  lib/skin/loader.ts             스킨 로더 (URL / 폴더 / zip, skin.json · OpenTaiko · TJAPlayer3 형식)
  lib/skin/opentaiko.ts          OpenTaiko 형식 경로/레이아웃/ini 해석
  lib/skin/storage.ts            기본 스킨 zip 저장 (IndexedDB)
  lib/render/renderer.ts         프레임 렌더러
  lib/audio/mix.ts               음원 + 타격음 믹싱 (OfflineAudioContext)
  lib/video/export.ts            프레임 단위 렌더링 + WebCodecs 인코딩 (mediabunny)
  lib/timeline.ts                영상 시작/끝 계산
test/                            파서/시뮬레이터/스킨 테스트 (vitest)
```

## 개발

```bash
npm test         # vitest
npm run check    # svelte-check (타입 검사)
npm run build
```

`*.zip`과 `skins/`는 `.gitignore`에 들어 있습니다. 제3자 스킨 파일은 커밋하지 마세요.

## 알려진 제한

- 1인 플레이 화면만 지원합니다 (더블 플레이 채보는 P1/P2를 따로 고를 수 있습니다).
- 타워 연출, 쿠스다마 전용 연출, `#JPOSSCROLL`, 세로 스크롤(복소수 `#SCROLL`의 허수부)은 아직 그리지 않습니다.
- 점수는 진타(真打)에 가까운 단순화된 계산이고, 게이지 증가량은 난이도별 근사치입니다.
