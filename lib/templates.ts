export type TemplateName = "Polite Nudge" | "Value Proposition" | "Breakup";

export interface EmailTemplate {
  name: TemplateName;
  subject: string;
  body: string;
}

/**
 * The three follow-up email templates (R7).
 * Placeholders: {{firstName}}, {{company}}, {{amount}}
 * Each under ~120 words, plain text.
 */
export const TEMPLATES: EmailTemplate[] = [
  {
    name: "Polite Nudge",
    subject: "Floating this back to the top, {{firstName}}",
    body: `Hi {{firstName}},

Just floating this back to the top of your inbox. I know things get busy, and I didn't want our conversation to get completely buried.

We were looking at a {{amount}} engagement for {{company}} — I still think there's a real fit here and I'd love to find a moment to pick up where we left off.

No pressure at all. Even a quick "not now" is totally helpful.

Would a 15-minute call this week or next work for you?

Looking forward to hearing from you,`,
  },
  {
    name: "Value Proposition",
    subject: "One thing that could move the needle at {{company}}",
    body: `Hi {{firstName}},

I've been thinking about {{company}} and wanted to share one concrete thought before I let this go.

Companies in your space typically see a 20–30% reduction in time-to-close after implementing what we discussed. At the {{amount}} level, that return tends to pay for itself in the first quarter.

I know timing matters. If the initiative is still on the roadmap, even a 15-minute check-in could help you decide whether to keep it active or put it on ice.

Would that be worth a quick call?

Best,`,
  },
  {
    name: "Breakup",
    subject: "Should I close the loop on this, {{firstName}}?",
    body: `Hi {{firstName}},

I haven't heard back in a while, so I wanted to reach out one last time before I close the file on the {{amount}} opportunity at {{company}}.

If the timing is off or priorities have shifted, that's completely fine — just say the word and I'll stop following up. No hard feelings at all.

If there's still interest, I'm happy to pick up wherever makes sense.

Either way, I wish {{company}} all the best.

Take care,`,
  },
];

/**
 * Renders a template body with deal-specific values substituted for placeholders.
 */
export function renderTemplate(
  body: string,
  vars: { firstName: string; company: string; amount: string }
): string {
  return body
    .replace(/\{\{firstName\}\}/g, vars.firstName)
    .replace(/\{\{company\}\}/g, vars.company)
    .replace(/\{\{amount\}\}/g, vars.amount);
}
