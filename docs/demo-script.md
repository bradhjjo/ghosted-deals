# Ghosted Deals — 데모 영상 대본 (3분 이내, Kiroween 2026 제출용)

- 공개 URL: https://bradhjjo.github.io/ghosted-deals/ (GitHub Pages, Vercel 복구 후 교체 가능)
- 녹화: 화면 캡처 + 내레이션. 1080p, 브라우저를 전체 화면으로 하고 localStorage 시드 데이터가 보이게 새로고침 후 시작.
- 총 분량 목표: 2분 40초 ~ 3분. 3분 초과 금지.

## 샷 리스트 + 내레이션

### 0:00–0:15 — 인트로 (15초)
- 샷: 무덤 보드 전체 화면. 천천히 스크롤하며 묘비 카드 2~3개 비추기.
- 내레이션: "Every salesperson knows this graveyard. Deals that went dark — no reply, no call, nothing. Ghosted Deals is a haunted CRM for the deals that ghosted you. You bury them, and when the time is right, you bring them back from the dead."

### 0:15–0:50 — 시드 딜 목록 + 통계 (35초)
- 샷: 상단 통계 바(묻힌 총액, 가장 오래된 유령, 부활률) → 묘비 카드 하나 클릭/호버해서 상세 보여주기 (회사명, 담당자, 금액, 마지막 접촉일, 고스트된 지 N일, haunting level).
- 내레이션: "Six deals are already buried here, worth 306,700 dollars. The stats bar shows the total buried value, the oldest ghost — 92 days silent — and the resurrection rate. Each tombstone shows the company, the contact, the deal value, and how long it's been haunting you."

### 0:50–1:20 — 딜 추가 (30초)
- 샷: "Bury a deal" / 딜 추가 폼 열기 → 회사명·담당자·금액·마지막 접촉일 입력 → 저장 → 새 묘비가 무덤에 나타나는 것.
- 내레이션: "When a new deal goes dark, you bury it. Company, contact, value, last touch — one form, and it gets its own tombstone in the graveyard."

### 1:20–2:10 — 부활 + 이메일 초안 생성·복사 (50초)
- 샷: 묘비 카드에서 Resurrect 클릭 → 모달 열림 → 템플릿 3종(정중한 넛지 / 가치 제안 / 브레이크업) 전환하며 초안 보여주기 → Copy 버튼 클릭 → "Copied" 표시 → 부활된 딜이 Resurrected 목록으로 이동.
- 내레이션: "Here's the resurrection. Pick a deal, choose a tone — a polite nudge, a value-led follow-up, or the breakup email — and Ghosted Deals drafts it for you. Copy it, send it, and the deal rises from the grave into the resurrected list."

### 2:10–2:30 — 묻기 + 통계 변화 (20초)
- 샷: 부활된 딜 하나를 다시 Bury → 통계 바의 부활률이 바뀌는 것 보여주기.
- 내레이션: "If it ghosts you again, bury it once more. The stats track everything — how much is buried, and how often your resurrections work."

### 2:30–2:50 — Kiro 활용 설명 (20초)
- 샷: VS Code / 터미널에서 `.kiro/specs/ghosted-deals/` (requirements.md, design.md, tasks.md 24개) → `.kiro/steering/` → `.kiro/hooks/format-on-save.json` 순서로 빠르게 비추기.
- 내레이션: "This was built spec-first with Kiro. Requirements, design, and 24 tasks lived in .kiro/specs — Kiro CLI implemented them all, guided by steering docs for product, structure, and tech, plus a format-on-save hook. No vibe-coding: the spec was the source of truth."

### 2:50–3:00 — 클로징 (10초)
- 샷: 무덤 보드 전체 + URL 자막 (https://bradhjjo.github.io/ghosted-deals/).
- 내레이션: "Ghosted Deals — because no deal should stay dead forever. Try it at the link below."

## 녹화 체크리스트
- [ ] 녹화 전 브라우저 localStorage 초기화 후 새로고침해 시드 6건 상태로 시작 (개발자 도구 → Application → Local Storage → `ghosted-deals:v1` 삭제 후 새로고침)
- [ ] 첫 화면 통계가 하이드레이션 후 시드 값으로 바뀌는 점: 녹화 시작 전 페이지를 미리 로드해 둘 것
- [ ] 마우스 커서 움직임은 천천히, 클릭 지점이 화면에 보이게
- [ ] 내레이션은 위 문장을 그대로 읽으면 3분 안에 들어감. 더 빠르면 템플릿 전환 샷을 1개 줄일 것
- [ ] YouTube에 Public(공개)으로 업로드, 제목: "Ghosted Deals — Haunted CRM | Kiroween 2026"
