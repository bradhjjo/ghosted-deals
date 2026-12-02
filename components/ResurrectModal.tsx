"use client";

import { useEffect, useRef, useState } from "react";
import { Deal } from "@/lib/deals";
import {
  TEMPLATES,
  TemplateName,
  renderTemplate,
  EmailTemplate,
} from "@/lib/templates";

interface ResurrectModalProps {
  deal: Deal;
  onClose: () => void;
}

const USD = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export default function ResurrectModal({ deal, onClose }: ResurrectModalProps) {
  const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate>(
    TEMPLATES[0]
  );
  const [copied, setCopied] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const firstName = deal.contactName.split(" ")[0];
  const amount = USD.format(deal.amount);

  const vars = { firstName, company: deal.company, amount };

  const renderedSubject = renderTemplate(selectedTemplate.subject, vars);
  const renderedBody = renderTemplate(selectedTemplate.body, vars);
  const fullEmail = `Subject: ${renderedSubject}\n\n${renderedBody}`;

  // Focus the close button on open, trap focus inside the dialog
  useEffect(() => {
    closeButtonRef.current?.focus();
  }, []);

  // Close on Escape
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(fullEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback: select the textarea content
      const textarea = dialogRef.current?.querySelector("textarea");
      if (textarea) {
        textarea.select();
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    }
  }

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      {/* Dialog */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Follow-up email for ${deal.company}`}
        className="flex w-full max-w-2xl flex-col gap-5 rounded-xl border border-green-700/40 bg-[#0f0d24] p-6 shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-normal text-green-400">
              👻 Returned from the Dead
            </h2>
            <p className="mt-0.5 text-sm text-gray-400">
              {deal.company} · {firstName} · {amount}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close template picker"
            className="rounded p-1 text-gray-400 transition-colors hover:text-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
          >
            ✕
          </button>
        </div>

        {/* Template picker */}
        <div
          role="group"
          aria-label="Choose an email template"
          className="flex flex-wrap gap-2"
        >
          {TEMPLATES.map((tpl) => (
            <button
              key={tpl.name}
              type="button"
              onClick={() => {
                setSelectedTemplate(tpl);
                setCopied(false);
              }}
              aria-pressed={selectedTemplate.name === tpl.name}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400 ${
                selectedTemplate.name === tpl.name
                  ? "border-green-500 bg-green-700/30 text-green-300"
                  : "border-gray-600/50 bg-gray-700/20 text-gray-400 hover:border-green-700/50 hover:text-green-400"
              }`}
            >
              {tpl.name}
            </button>
          ))}
        </div>

        {/* Subject line */}
        <div>
          <p className="mb-1 text-xs font-semibold tracking-wider text-gray-500 uppercase">
            Subject
          </p>
          <p className="rounded border border-gray-700/50 bg-[#17132b] px-3 py-2 text-sm text-gray-200">
            {renderedSubject}
          </p>
        </div>

        {/* Body preview */}
        <div className="flex flex-col gap-1">
          <p className="text-xs font-semibold tracking-wider text-gray-500 uppercase">
            Body
          </p>
          <textarea
            readOnly
            value={renderedBody}
            rows={10}
            aria-label="Email body preview"
            className="w-full resize-none rounded border border-gray-700/50 bg-[#17132b] px-3 py-2 font-mono text-sm leading-relaxed text-gray-200 focus:outline-none"
          />
        </div>

        {/* Copy button + confirmation */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={handleCopy}
            className="rounded border border-green-600/60 bg-green-700/25 px-5 py-2 text-sm font-semibold text-green-300 transition-colors hover:bg-green-700/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
          >
            Copy to Clipboard
          </button>
          {/* aria-live region — always rendered so screen readers announce the change */}
          <span
            aria-live="polite"
            aria-atomic="true"
            className={`text-sm font-medium text-green-400 transition-opacity duration-300 ${
              copied ? "opacity-100" : "opacity-0"
            }`}
          >
            {copied ? "Copied!" : ""}
          </span>
        </div>
      </div>
    </div>
  );
}
