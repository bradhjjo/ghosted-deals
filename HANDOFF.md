# HANDOFF — Ghosted Deals, Kiroween 2026 마무리

> 이 파일만 읽으면 된다. 로컬 머신에서 이 레포를 클론/풀한 뒤 Claude Code에
> "HANDOFF.md를 읽고 남은 일을 마무리해줘"라고 하면 된다.
> 채팅 기록이나 다른 파일은 필요 없다. 이 파일이 유일한 전달 경로다.

## 마감

- **2026-12-04 16:00 CST (14:00 PT)** — Kiroween 2026 Devpost 제출 마감.
- 제출처: https://kiroween.devpost.com/
- 카테고리: Costume Contest

## 프로젝트 요약

- Ghosted Deals: 고스트된 영업 딜을 무덤에 묻고 부활 팔로업 초안을 뽑는 앱.
- 스택: Next.js App Router + TypeScript + Tailwind. 백엔드/로그인 없음.
  데이터는 localStorage + 시드 6건.
- 레포: https://github.com/bradhjjo/ghosted-deals (public, MIT)
- 라이브 앱: https://bradhjjo.github.io/ghosted-deals/ (GitHub Pages, 동작 확인됨)
- Kiro 스펙: `.kiro/specs/ghosted-deals/` (requirements EARS R1~R12, design,
  tasks 24개), `.kiro/steering/` 3종, `.kiro/hooks/format-on-save.json`.

## 완료된 것 (검증됨)

- Kiro CLI 3.8.1로 태스크 24개 중 구현 범위 21개 전부 구현 (손코딩 없음).
- `npm run build` 통과. 커밋 6개 main 푸시됨.
- GitHub Pages 배포 완료 (main 브랜치는 Vercel용 설정 유지, static export
  설정은 chore/gh-pages-export 브랜치에만 있음. main을 건드리지 말 것).
- Vercel 배포는 OAuth 연결 만료로 막혀 있음. 지금은 GitHub Pages URL로 제출한다.
  Vercel을 복구하라는 지시가 아니다.

## 남은 일 (이것만 하면 된다)

1. **데모 영상 대본 검증** — `docs/demo-script.md` (2분 40초, 샷별 내레이션).
   대본의 `[총액]`, `[N]` 플레이스홀더를 시드 데이터 실제 값으로 채울 것.
   시드 데이터는 코드에서 확인할 것 (추측 금지).
   녹화 전 체크리스트도 대본 하단에 있다.
2. **Devpost 제출 필드 최종본 준비** — `docs/submission-draft.md`에 초안 있음
   (Title/Tagline/Description/Kiro 활용 설명문). 영상 링크 칸만 비어 있다.
   YouTube 링크를 받으면 채워서 최종본을 `docs/submission-final.md`로 저장할 것.
3. **제출 전 최종 점검** — 라이브 앱이 열리는지, 시드 6건이 보이는지,
   추가 → 부활 → 복사 → 묻기 흐름이 되는지 브라우저에서 직접 확인할 것.
   (단, 이 머신에 로그인된 브라우저 세션이 없을 수 있다. 안 되면
   확인 못한 항목을 명시하고, 판단이 필요한 부분은 사용자에게 물을 것.)

## 마무리 방법 (2026-12-04 Brad 검증 완료 — 전자동 파이프라인)

- 사용자가 검증 완료: 로컬 머신의 Claude Code에 모든 도구를 주면
  영상 녹화, 음성 더빙(TTS), YouTube 업로드, Devpost 제출까지
  사용자 도움 없이 가능하다.
- **지시서: `docs/claude-code-prompt.md`** — 이 파일 전체가 Claude Code용
  상세 프롬프트다. 로컬에서 이 파일을 그대로 붙여넣거나
  "docs/claude-code-prompt.md를 읽고 끝까지 실행해줘"라고 하면 된다.
- 파이프라인: 0단계 환경 점검 → 1단계 대본 숫자 채우기 → 2단계 영상 녹화
  (1080p) → 3단계 TTS 더빙+합성(3분 이내) → 4단계 YouTube 공개 업로드 →
  5단계 Devpost 제출. 각 단계 시작 전 동작 여부를 먼저 확인하고,
  안 되는 단계는 건너뛰고 마지막에 정확히 보고한다.
- 아래 "Claude Code가 할 수 없는 일" 항목은 구버전 전제라 폐기됐다.
  단, 이 머신에 저장된 인증 정보(YouTube 업로드, Devpost 세션)가 없으면
  해당 단계는 건너뛰고 최종본(`docs/submission-final.md`)까지만 준비한다.
  로그인 정보를 묻거나 새로 만들지 않는다.

## 선택 사항 (사용자가 결정해야 함 — 멋대로 하지 말 것)

- Best Student Project ($1,500 + Kiro Pro Max 1년): UT Austin MSAI 재학생이라
  조건에 맞을 수 있음. 제출 시 LinkedIn·학생 이메일·학년/학위·학교명 필요.
- Social Blitz: #KiroweenHackathon26 포스트 1개 + URL을 제출에 포함.
- Bonus Blog Prize: Kiro 관련 공개 블로그 포스트 1개 + URL 포함.

## DO NOT

- main 브랜치의 앱 코드를 바꾸지 말 것. 남은 일은 문서·검증뿐이다.
- Vercel 재연결/배포를 시도하지 말 것.
- Devpost·YouTube·GitHub에 사용자 대신 로그인하거나 제출하지 말 것.
- 마감(2026-12-04 16:00 CST)을 넘기는 제안을 하지 말 것.
