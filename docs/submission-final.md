# Ghosted Deals — Devpost 제출 최종본 (Kiroween 2026, Costume Contest)

마감: 2026-12-04 16:00 CST (14:00 PT) · 제출처: https://kiroween.devpost.com/

> 상태 (2026-12-04 10:25 CST): **미제출.** 영상 파일은 준비됐지만 YouTube 업로드와
> Devpost 제출은 자동으로 하지 못했다. 이유와 남은 순서는 `docs/submission-log.md`를 볼 것.

## Devpost 제출 필드

- **Title:** Ghosted Deals
- **Tagline:** A haunted CRM for sales deals that went dark — bury them, then resurrect them with a follow-up.
- **Category:** Costume Contest
- **GitHub:** https://github.com/bradhjjo/ghosted-deals
- **App URL:** https://bradhjjo.github.io/ghosted-deals/
- **Demo video:** https://youtu.be/_mfZwRpI6KM (Public)
- **Description:** Sales deals go dark every day, and most CRMs just let them rot in a pipeline. Ghosted Deals turns dead deals into tombstones in a graveyard: each one shows the company, deal value, days since last contact, and a haunting level. When you're ready, resurrect a deal — pick one of three follow-up tones (polite nudge, value-add, breakup) and get a draft email to copy and send. Stats track total buried value, the oldest ghost, and resurrection rate. No login, no backend — data lives in localStorage with six seeded ghost deals, so judges can try it instantly.
- **How Kiro was used (write-up):** The project was built with Kiro CLI 3.8.1 using spec-driven development. I wrote requirements (EARS format), design, and a 24-task implementation plan under .kiro/specs/ghosted-deals/, plus steering docs for product, structure, and tech. Kiro CLI then implemented all 21 build tasks across 6 non-interactive chat sessions — Next.js 16 + Tailwind v4 scaffold, data layer with localStorage, graveyard board, add-deal form, bury/resurrect actions, three email templates, stats bar, and the graveyard theme. I also used a Kiro agent hook (format-on-save with Prettier). No implementation code was written by hand; every line went through Kiro. Compared to vibe coding, the spec kept the build in scope for a 2-day deadline: the plan said exactly what to build, and Kiro executed it.

## YouTube 업로드 설정 (그대로 쓰면 됨)

- 파일: `docs/demo-final-el.mp4` (1920×1080, 172.5초, H.264 + AAC, ElevenLabs 내레이션)
- 공개 범위: Public
- 제목: `Ghosted Deals — Haunted CRM | Kiroween 2026`
- 설명:

```
Ghosted Deals is a haunted CRM for sales deals that went dark: bury them in the graveyard, then resurrect them with a follow-up email draft. Built spec-first with Kiro for Kiroween 2026 (Costume Contest).

Try it: https://bradhjjo.github.io/ghosted-deals/
Code: https://github.com/bradhjjo/ghosted-deals
```

## 보너스상 (결정 필요, 신청하지 않음)

- Best Student Project: LinkedIn, 학생 이메일, 학년/학위, 학교명이 필요하다. 신청 여부는 직접 결정할 것.
- Social Blitz: #KiroweenHackathon26 포스트 1개 + URL.
- Bonus Blog Prize: 공개 블로그 포스트 1개 + URL.
