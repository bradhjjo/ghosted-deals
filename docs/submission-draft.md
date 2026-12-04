# Ghosted Deals — Devpost 제출 초안 (Kiroween 2026, Costume Contest)

마감: 2026-12-04 16:00 CST (14:00 PT).
레포: https://github.com/bradhjjo/ghosted-deals
앱 URL: https://bradhjjo.github.io/ghosted-deals/ (GitHub Pages, 라이브 확인됨)
데모 영상 대본: docs/demo-script.md (2분 40초, 샷별 내레이션)

## Devpost 제출 필드

- **Title:** Ghosted Deals
- **Tagline:** A haunted CRM for sales deals that went dark — bury them, then resurrect them with a follow-up.
- **Category:** Costume Contest
- **GitHub:** https://github.com/bradhjjo/ghosted-deals (public, MIT, 루트에 /.kiro 포함)
- **App URL:** https://bradhjjo.github.io/ghosted-deals/
- **Demo video:** (YouTube 공개 링크, 3분 이내 — 업로드 후 채울 것)
- **Description:** Sales deals go dark every day, and most CRMs just let them rot in a pipeline. Ghosted Deals turns dead deals into tombstones in a graveyard: each one shows the company, deal value, days since last contact, and a haunting level. When you're ready, resurrect a deal — pick one of three follow-up tones (polite nudge, value-add, breakup) and get a draft email to copy and send. Stats track total buried value, the oldest ghost, and resurrection rate. No login, no backend — data lives in localStorage with six seeded ghost deals, so judges can try it instantly.
- **How Kiro was used (write-up):** The project was built with Kiro CLI 3.8.1 using spec-driven development. I wrote requirements (EARS format), design, and a 24-task implementation plan under .kiro/specs/ghosted-deals/, plus steering docs for product, structure, and tech. Kiro CLI then implemented all 21 build tasks across 6 non-interactive chat sessions — Next.js 16 + Tailwind v4 scaffold, data layer with localStorage, graveyard board, add-deal form, bury/resurrect actions, three email templates, stats bar, and the graveyard theme. I also used a Kiro agent hook (format-on-save with Prettier). No implementation code was written by hand; every line went through Kiro. Compared to vibe coding, the spec kept the build in scope for a 2-day deadline: the plan said exactly what to build, and Kiro executed it.

## 보너스상 검토 (결정 필요)

- **Best Student Project (Costume Contest) — $1,500 + Kiro Pro Max 1년:** 팀 전원이 재학생이어야 함. Brad는 UT Austin MSAI 재학생(2026 Fall 졸업 예정)이라 조건에 맞을 수 있음. 제출 시 LinkedIn, 학생 이메일, 학년/학위, 학교명 필요. 노려볼 만함.
- **Social Blitz — Kiro Pro+ 3개월 (5명):** 제출 기간 중 #KiroweenHackathon26 해시태그로 소셜 포스트 1개 + URL을 제출에 포함. 싸게 노릴 수 있음.
- **Bonus Blog Prize — Kiro 크레딧 2,000 (100명):** Kiro와 프로젝트에 대한 공개 블로그 포스트 1개 + URL 포함.
- **Best Startup Project ($10,000):** 스타트업 대표 확인 + LinkedIn + 스타트업 웹사이트 필요. Ghosted Deals는 스타트업이 아니라 패스하는 게 맞음.

## 남은 체크리스트

- [ ] 데모 영상 녹화 + YouTube 공개 업로드 (대본 docs/demo-script.md, 제목: "Ghosted Deals — Haunted CRM | Kiroween 2026")
- [ ] Devpost 폼 작성·제출 (위 초안 복사, 영상 링크 채우기)
- [ ] (선택) 학생 보너스상 여부 결정, Social Blitz 포스트, 블로그 포스트
