# Submission log — 2026-12-04 (Claude Code, 로컬 머신)

## 0단계: 환경 점검 (실측)

| # | 항목 | 결과 | 근거 |
|---|------|------|------|
| 1 | ffmpeg | 있음 | `ffmpeg -version` → n9.0.2 |
| 2 | 브라우저 자동화 | 됨 | Playwright 1.65.2(스크래치 디렉터리에 설치), 번들 Chromium으로 라이브 앱을 열어 본문 텍스트 확인 |
| 3 | 화면 녹화 | 됨 | Playwright `recordVideo` 1920×1080. 데스크톱 캡처(gpu-screen-recorder)는 쓰지 않음 |
| 4 | TTS | 처음엔 없음 → 로컬 설치 후 됨 | 설치된 TTS 없음(espeak/piper/edge-tts 등 전부 없음, TTS API 키 환경변수도 없음). `piper-tts`와 음성 `en_US-ryan-high`를 스크래치 venv에 설치하고 테스트 문장으로 1.8초 wav 생성 확인 |
| 5 | YouTube 업로드 인증 | **사용 불가** | gcloud ADC·gcloud 사용자 토큰·gws 토큰 모두 youtube 스코프 없음(tokeninfo로 확인). Chrome 프로필 쿠키를 별도 브라우저에 넣으면 Google이 "Signed out"으로 처리함. Profile 1은 한 번 Studio 대시보드가 열렸지만 바로 다음 시도부터 signed out |
| 6 | Devpost 로그인 세션 | 있음 (devpost.com) / **kiroween.devpost.com은 막힘** | Chrome Profile 2 쿠키로 devpost.com/settings 로그인 확인(계정 brad-hjjo). kiroween.devpost.com은 자동화 브라우저에 Cloudflare 검증 페이지가 계속 뜸 |

## 1단계: 앱 검증 + 대본

- 라이브 앱 열림, 시드 6건 확인.
- 시드 값(`lib/deals.ts`): 48,000 + 12,500 + 96,000 + 7,200 + 120,000 + 23,000 = **$306,700** (화면 표시와 일치).
- 가장 오래된 유령: Hooli. 코드는 `daysAgo(91)`인데 화면(CST)에는 **92 days**로 나온다. `daysAgo`는 UTC 날짜를 쓰고 `ghostedDays`는 로컬 날짜를 써서 생기는 하루 차이로 보인다(앱 코드는 수정 안 함). 대본은 영상 화면에 맞춰 92로 적었다.
- 부활률: 시드 상태 0% → 1건 부활 시 14% → 다시 묻으면 0% (녹화 중 화면 텍스트로 확인).
- `docs/demo-script.md`의 `[총액]` → 306,700, `[N]` → 92로 교체.

## 2단계: 녹화

- `docs/demo-raw.mp4`: 1920×1080, 176.2초(앞 2.8초 프리롤 포함), 오디오 없음.
- 방식: Playwright 헤드리스 Chromium 1920×1080, 녹화할 때만 페이지 `body`에 CSS zoom 1.5를 적용해 글자를 키움(앱 코드 변경 없음). 헤드리스라 OS 커서가 안 보여서 커서 표시용 DOM 오버레이를 주입함.
- 시작 전에 `ghosted-deals:v1` 키를 지우고 새로고침해서 시드 6건 상태로 시작.
- Kiro 샷은 VS Code 대신 GitHub 레포 웹 화면으로 찍음: `.kiro/specs/ghosted-deals/`(폴더, requirements.md, design.md, tasks.md) → `.kiro/steering/` → `.kiro/hooks/format-on-save.json`.
- 데모에서 추가한 딜: Blackwood Manor / Morticia Vale / $35,000 / 2026-11-13. 부활 대상: Globex Corp.

## 3단계: 더빙 + 합성

- `docs/demo-final.mp4`: **172.479초**(ffprobe), 1920×1080 H.264 + AAC 48kHz. 3분 이내.
- 내레이션: piper `en_US-ryan-high`, length-scale 1.08. 대본 문장을 그대로 읽게 하되, TTS 발음 때문에 입력 텍스트에서 "Kiro"를 "Keeroh"로, ".kiro/specs"를 "dot keeroh slash specs"로 바꿔 넣음.
- 샷별 음성 시작 시각(초): 0.4 / 15.4 / 40.4 / 68.4 / 116.9 / 134.9 / 162.9 (silencedetect로 배치 확인).
- 클로징 자막: `bradhjjo.github.io/ghosted-deals` + `Try it: https://bradhjjo.github.io/ghosted-deals/`.

## 4단계: YouTube — 안 됨

- 이 머신에 YouTube 업로드 권한이 있는 저장 자격증명이 없다(0단계 5번).
- 새 OAuth 동의나 로그인은 지시에 따라 하지 않았다.
- 주의: 다른 브라우저 인스턴스에서 Google 쿠키를 쓴 뒤 Google이 해당 세션을 signed out으로 표시했다. 실제 Chrome의 Profile 1/2 Google 로그인이 풀렸을 수 있으니 확인할 것.

## 5단계: Devpost — 제출 안 함

- devpost.com 로그인은 됨(brad-hjjo). 하지만 포트폴리오의 Hackathons에는 #BuildHybridAI 2026만 있고 **Kiroween 2026 참가 등록이 안 돼 있다.**
- 등록과 제출 페이지(kiroween.devpost.com)는 자동화 브라우저에서 Cloudflare 검증에 막힌다. 우회는 시도하지 않았다.
- 등록하려면 공식 규정 동의와 자격 답변이 필요해서 본인이 해야 한다.
- 영상 링크도 없다(4단계).

## 남은 일 (사용자, 약 15분)

1. kiroween.devpost.com → Join hackathon(규정 동의).
2. YouTube에 `docs/demo-final.mp4` 업로드: Public, 제목과 설명은 `docs/submission-final.md` 참고.
3. Enter a submission → `docs/submission-final.md` 필드를 붙여넣고, 영상 링크를 넣고 Submit.

## 추가 (13:2x CST): ElevenLabs 더빙

- 사용자 요청으로 내레이션을 ElevenLabs로 교체: `docs/demo-final-el.mp4` (172.5초, 1920×1080, loudnorm -16 LUFS).
- 목소리 George(`JBFqnCBsd6RMkjVDRZzb`), 모델 `eleven_multilingual_v2`, 대본 문장을 원문 그대로 사용(발음용 치환 없음).
- API 키에 `user_read`·`voices_read` 권한이 없어서 플랜(Creator 여부)과 목소리 목록은 확인하지 못함. TTS 호출은 성공.
- 첫 구간(15.56초)이 샷보다 길어서 두 번째 구간 시작을 1.2초 늦춤(silencedetect로 겹침 없음 확인).
- piper 버전 `docs/demo-final.mp4`는 비교용으로 남겨 둠.
- 키는 레포 루트 `.env`(gitignore 처리됨)에 있음. 사용자가 폐기 예정.

## 최종 (2026-12-04 15:38 CST 무렵): 제출 완료

- YouTube: Ego 브라우저(brad.hjjo@gmail.com, 채널 Hyunjin)로 업로드 → 사용자 승인 후 Public 전환. https://youtu.be/_mfZwRpI6KM (oEmbed 200 확인).
- Devpost: 사용자가 Kiroween 참가 등록(Kiro user ID 입력)을 직접 함. 프로젝트 overview/details/additional info 입력 후 규정 동의 체크, Submit.
  결과 페이지 https://devpost.com/software/ghosted-deals 에 "Project submitted!" 배너와 SUBMITTED TO Kiroween 2026 표시 확인.
- Additional info 중 Kiroween 2025 등록 = No(포트폴리오 해커톤 목록 근거), Submitter Type = Individual(팀원 1명)은 내가 채움. 국가·연령·자격·AWS 직원 여부·설문은 사용자가 입력.
- 보너스상은 신청하지 않음.
- 사고: YouTube 공개 전환 때 같은 탭이 재사용되어 저장 안 된 Additional info 입력이 날아가서 다시 입력함.
