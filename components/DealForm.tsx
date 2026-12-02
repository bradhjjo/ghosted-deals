"use client";

import { useState } from "react";
import { Deal } from "@/lib/deals";

interface DealFormProps {
  onAddDeal: (deal: Deal) => void;
}

interface FormErrors {
  company?: string;
  contactName?: string;
  amount?: string;
  lastContactDate?: string;
}

export default function DealForm({ onAddDeal }: DealFormProps) {
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [amount, setAmount] = useState("");
  const [lastContactDate, setLastContactDate] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!company.trim()) errs.company = "Company name is required.";
    if (!contactName.trim()) errs.contactName = "Contact name is required.";
    if (!lastContactDate) {
      errs.lastContactDate = "Last contact date is required.";
    }
    const parsed = parseFloat(amount);
    if (!amount.trim()) {
      errs.amount = "Amount is required.";
    } else if (isNaN(parsed) || parsed <= 0) {
      errs.amount = "Amount must be a positive number.";
    }
    return errs;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const deal: Deal = {
      id: crypto.randomUUID(),
      company: company.trim(),
      contactName: contactName.trim(),
      amount: parseFloat(amount),
      lastContactDate,
      status: "buried",
      createdAt: new Date().toISOString(),
      resurrectedAt: null,
    };

    onAddDeal(deal);

    // Reset form
    setCompany("");
    setContactName("");
    setAmount("");
    setLastContactDate("");
    setErrors({});
  }

  return (
    <section
      aria-label="Add a deal"
      className="rounded-lg border border-purple-700/30 bg-[#17132b] px-6 py-6 shadow-lg"
    >
      <h2 className="font-display mb-5 text-2xl font-normal text-green-400">
        ⚰️ Bury a New Deal
      </h2>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        {/* Company */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="deal-company"
            className="text-sm font-medium text-gray-300"
          >
            Company{" "}
            <span aria-hidden="true" className="text-red-400">
              *
            </span>
          </label>
          <input
            id="deal-company"
            type="text"
            value={company}
            onChange={(e) => {
              setCompany(e.target.value);
              if (errors.company)
                setErrors((prev) => ({ ...prev, company: undefined }));
            }}
            placeholder="Acme Corp"
            aria-describedby={errors.company ? "deal-company-error" : undefined}
            aria-invalid={errors.company ? true : undefined}
            className="rounded border border-gray-600/50 bg-gray-800/60 px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400 aria-[invalid=true]:border-red-500/70"
          />
          {errors.company && (
            <p
              id="deal-company-error"
              role="alert"
              className="text-xs text-red-400"
            >
              {errors.company}
            </p>
          )}
        </div>

        {/* Contact name */}
        <div className="flex flex-col gap-1">
          <label
            htmlFor="deal-contact-name"
            className="text-sm font-medium text-gray-300"
          >
            Contact name{" "}
            <span aria-hidden="true" className="text-red-400">
              *
            </span>
          </label>
          <input
            id="deal-contact-name"
            type="text"
            value={contactName}
            onChange={(e) => {
              setContactName(e.target.value);
              if (errors.contactName)
                setErrors((prev) => ({ ...prev, contactName: undefined }));
            }}
            placeholder="Dana Kim"
            aria-describedby={
              errors.contactName ? "deal-contact-name-error" : undefined
            }
            aria-invalid={errors.contactName ? true : undefined}
            className="rounded border border-gray-600/50 bg-gray-800/60 px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400 aria-[invalid=true]:border-red-500/70"
          />
          {errors.contactName && (
            <p
              id="deal-contact-name-error"
              role="alert"
              className="text-xs text-red-400"
            >
              {errors.contactName}
            </p>
          )}
        </div>

        {/* Amount and Last contact date — side by side on wider screens */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {/* Amount */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="deal-amount"
              className="text-sm font-medium text-gray-300"
            >
              Amount (USD){" "}
              <span aria-hidden="true" className="text-red-400">
                *
              </span>
            </label>
            <input
              id="deal-amount"
              type="number"
              min="0.01"
              step="any"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                if (errors.amount)
                  setErrors((prev) => ({ ...prev, amount: undefined }));
              }}
              placeholder="25000"
              aria-describedby={errors.amount ? "deal-amount-error" : undefined}
              aria-invalid={errors.amount ? true : undefined}
              className="rounded border border-gray-600/50 bg-gray-800/60 px-3 py-2 text-sm text-gray-100 placeholder-gray-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400 aria-[invalid=true]:border-red-500/70"
            />
            {errors.amount && (
              <p
                id="deal-amount-error"
                role="alert"
                className="text-xs text-red-400"
              >
                {errors.amount}
              </p>
            )}
          </div>

          {/* Last contact date */}
          <div className="flex flex-col gap-1">
            <label
              htmlFor="deal-last-contact"
              className="text-sm font-medium text-gray-300"
            >
              Last contact date{" "}
              <span aria-hidden="true" className="text-red-400">
                *
              </span>
            </label>
            <input
              id="deal-last-contact"
              type="date"
              value={lastContactDate}
              onChange={(e) => {
                setLastContactDate(e.target.value);
                if (errors.lastContactDate)
                  setErrors((prev) => ({
                    ...prev,
                    lastContactDate: undefined,
                  }));
              }}
              aria-describedby={
                errors.lastContactDate ? "deal-last-contact-error" : undefined
              }
              aria-invalid={errors.lastContactDate ? true : undefined}
              className="rounded border border-gray-600/50 bg-gray-800/60 px-3 py-2 text-sm text-gray-100 [color-scheme:dark] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400 aria-[invalid=true]:border-red-500/70"
            />
            {errors.lastContactDate && (
              <p
                id="deal-last-contact-error"
                role="alert"
                className="text-xs text-red-400"
              >
                {errors.lastContactDate}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="mt-1 self-start rounded border border-green-600/60 bg-green-700/30 px-5 py-2 text-sm font-semibold text-green-300 transition-colors hover:bg-green-700/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-400"
        >
          Bury It 🪦
        </button>
      </form>
    </section>
  );
}
