# Claude Code 지시서 — Ghosted Deals Kiroween 2026 제출 완전 마무리

> 로컬 머신에서 Claude Code에 이 파일 전체를 그대로 붙여넣거나,
> "docs/claude-code-prompt.md를 읽고 끝까지 실행해줘"라고 하면 된다.
> 사용자가 중간에 개입하지 않는다. 막히는 단계가 있으면 멈추지 말고,
> 할 수 있는 데까지 진행하고 마지막에 정확히 보고한다.

## 목표

- **2026-12-04 16:00 CST (14:00 PT)** 까지 Kiroween 2026 Devpost 제출 완료.
- 제출처: https://kiroween.devpost.com/ — 카테고리: Costume Contest
- 프로젝트: Ghosted Deals (고스트된 영업 딜을 무덤에 묻고 부활 팔로업 초안을 뽑는 앱)
- 레포: https://github.com/bradhjjo/ghosted-deals (public, MIT)
- 라이브 앱: https://bradhjjo.github.io/ghosted-deals/ (GitHub Pages)

## 전제 (사용자 검증 완료)

- 이 머신에서 Claude Code가 모든 도구를 쓸 수 있다.
- 화면 녹화, 음성 더빙(TTS), YouTube 업로드, Devpost 제출이 가능하다.
- **다만 각 단계 시작 전에 해당 기능이 실제로 동작하는지 먼저 확인할 것.**
  안 되는 단계가 있으면 그 단계만 건너뛰고, 가능한 데까지 진행한 뒤
  마지막에 "뭐가 안 됐고 왜 안 됐는지"를 정확히 보고할 것.
  절대로 추측으로 "됐다"고 보고하지 말 것.

## 0단계: 환경 점검 (작업 전에 전부 확인하고 기록할 것)

1. `ffmpeg` 설치 여부 및 버전 (`ffmpeg -version`)
2. 브라우저 자동화 동작 여부 (Playwright/Chromium — `npx playwright --version`,
   브라우저 실행 테스트)
3. 화면 녹화 경로: Playwright 내장 영상 녹화(`video` 옵션) 우선.
   디스플레이가 있으면 ffmpeg 화면 캡처도 대안으로 둔다.
   둘 다 안 되면 이 단계에서 멈추지 말고 보고에 적을 것.
4. TTS 도구 동작 여부 (이 머신에 설정된 TTS — API든 로컬이든).
   테스트 문장 1개로 음성 파일이 나오는지 확인할 것.
5. YouTube 업로드 인증 정보 존재 여부 (이 머신에 저장된 것).
6. Devpost 로그인 세션 존재 여부 (브라우저 프로필에 저장된 세션).
7. 위 6개 결과를 `docs/submission-log.md`에 기록하고 나서 다음 단계로 갈 것.

## 1단계: 앱 검증 + 대본 숫자 채우기

- 라이브 앱(https://bradhjjo.github.io/ghosted-deals/)이 열리는지 확인.
  안 열리면 로컬에서 `npm run build && npm start`로 확인.
- 시드 데이터 6건의 실제 값을 코드에서 직접 확인할 것 (추측 금지):
  - 묻힌 총액, 가장 오래된 유령의 고스트 일수, 부활률
- `docs/demo-script.md`의 `[총액]`, `[N]` 플레이스홀더를 실제 값으로 교체.
- 대본 총 분량 2분 40초 ~ 3분. **3분 초과 절대 금지.**
- 대본 하단의 녹화 체크리스트를 그대로 따를 것.

## 2단계: 데모 영상 녹화 (1080p, 화면 + 조작)

- 브라우저 전체 화면, 1080p.
- 녹화 전 localStorage 초기화: `ghosted-deals:v1` 키 삭제 후 새로고침해서
  시드 6건 상태로 시작할 것.
- 대본 샷 리스트 순서대로 진행 (0:00 인트로 → 통계 → 딜 추가 → 부활+복사
  → 다시 묻기 → Kiro 활용 설명 → 클로징).
- 마우스 움직임은 천천히, 클릭 지점이 화면에 보이게.
- 마지막 샷: VS Code/터미널에서 `.kiro/specs/ghosted-deals/`
  (requirements.md, design.md, tasks.md) → `.kiro/steering/` →
  `.kiro/hooks/format-on-save.json` 순서로 비추기.
- 클로징 자막: https://bradhjjo.github.io/ghosted-deals/
- 녹화본을 `docs/demo-raw.mp4`로 저장하고, 해상도와 길이를 확인할 것.

## 3단계: 음성 더빙 + 합성

- 대본 내레이션(영어, 대본 문장 그대로)을 TTS로 생성.
- 속도는 자연스럽게. 영상 각 샷 길이에 맞춰 오디오를 배치할 것.
- ffmpeg으로 영상+오디오 합성 → 최종 `docs/demo-final.mp4`.
- `ffprobe`로 최종 길이 측정: **3분 이내인지 반드시 확인할 것.**
  초과하면 템플릿 전환 샷을 1개 줄여서 다시 합성할 것.

## 4단계: YouTube 업로드

- 이 머신에 저장된 YouTube 업로드 인증 정보를 쓸 것.
  인증 정보가 없으면 이 단계는 건너뛰고 보고에 적을 것.
- 설정: **Public(공개)**.
- 제목: `Ghosted Deals — Haunted CRM | Kiroween 2026`
- 설명란: 앱 URL(https://bradhjjo.github.io/ghosted-deals/)과
  레포 URL(https://github.com/bradhjjo/ghosted-deals)을 포함할 것.
- 업로드 후 공개 링크를 받아서, 로그인하지 않은 상태에서도 열리는지 확인할 것.
- 링크를 `docs/submission-final.md`에 기록할 것.

## 5단계: Devpost 제출

- 제출 필드는 `docs/submission-draft.md` 초안을 그대로 쓴다.
  (Title/Tagline/Description/Kiro 활용 설명문 — 이미 작성됨.)
- 4단계에서 받은 YouTube 링크를 Demo video 칸에 채울 것.
- 이 머신 브라우저 프로필에 저장된 Devpost 로그인 세션으로
  https://kiroween.devpost.com/ 에 제출할 것.
- 제출 완료 페이지의 확인 문구를 캡처해서 보고에 포함할 것.
- **로그인 세션이 없으면 제출하지 말 것.** 대신 `docs/submission-final.md`에
  영상 링크까지 채운 최종본을 저장하고, "로그인만 하면 제출 가능" 상태로
  보고할 것. 로그인 정보를 묻거나 새로 만들지 말 것.

## 최종 보고 (작업이 끝나면 아래 형식으로 정확히 보고할 것)

- 영상 파일: 경로 + 길이(초) + 해상도
- YouTube 링크: (공개 확인 여부 포함)
- Devpost 제출 상태: 제출됨(확인 문구 포함) / 대기 중(사유 포함)
- 환경 점검 결과 (0단계 6개 항목 각각)
- 사용한 도구 목록 (ffmpeg/Playwright/TTS/YouTube API 등)
- 안 된 단계가 있으면: 무엇이 안 됐고, 원인이 무엇인지

## DO NOT

- main 브랜치의 앱 코드를 바꾸지 말 것. 남은 일은 영상·제출뿐이다.
- Vercel 재연결/배포를 시도하지 말 것. 제출 URL은 GitHub Pages다.
- 숫자·사실을 추측하지 말 것. 시드 데이터와 실제 화면에서 직접 확인할 것.
- 보너스상(Best Student Project / Social Blitz / Blog Prize)을 멋대로 신청하지
  말 것. LinkedIn·학생 이메일 등 개인정보가 필요하고, 결정은 사용자가 한다.
  (준비만 하고 결정은 보고에 남길 것.)
- 마감(2026-12-04 16:00 CST)을 넘기는 제안을 하지 말 것.
- 사용자에게 로그인 정보·비밀번호·API 키를 묻지 말 것.
  이 머신에 저장된 것만 쓴다. 없으면 건너뛰고 보고한다.
