"use client";

import { FormEvent, ReactNode, useState } from "react";
import { Button, Card } from "./ui";

type Status = "idle" | "loading" | "success" | "error";

/** Posts the form to one of the /api/onboarding routes and shows the result. */
export function OnboardingForm({
  action,
  children,
  submitLabel,
  successTitle,
  successSubtitle,
  maxFileBytes,
}: {
  action: string;
  children: ReactNode;
  submitLabel: string;
  successTitle: string;
  successSubtitle: string;
  maxFileBytes?: number;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  if (status === "success") {
    return (
      <Card tint="mint" className="bg-sw-mint-soft text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-sw-mint">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="text-sw-on-mint">
            <path d="M20 6L9 17l-5-5" />
          </svg>
        </div>
        <h3 className="mt-4 text-2xl font-bold text-sw-on-surface">{successTitle}</h3>
        <p className="mt-2 text-sw-on-surface-variant">{successSubtitle}</p>
      </Card>
    );
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (maxFileBytes) {
      for (const value of formData.values()) {
        if (value instanceof File && value.size > maxFileBytes) {
          setStatus("error");
          setMessage("That file is over 4 MB. Please upload a smaller PDF or photo.");
          return;
        }
      }
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch(action, { method: "POST", body: formData });
      const result = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (res.ok && result.ok) {
        setStatus("success");
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setStatus("error");
        setMessage(result.message || "");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <fieldset disabled={status === "loading"} className="m-0 flex min-w-0 flex-col gap-6 border-0 p-0">
        {children}
      </fieldset>
      {status === "error" ? (
        <p className="text-sm font-semibold text-sw-error">
          {message || "Something went wrong sending that. Please try again, or email us at info@studywiser.org."}
        </p>
      ) : null}
      <Button type="submit" variant="primary" disabled={status === "loading"} className="self-start">
        {status === "loading" ? "Sending…" : submitLabel}
      </Button>
    </form>
  );
}

/** Required statements, one per line, each with its own checkbox. */
export function AgreementChecks({ options }: { options: string[] }) {
  return (
    <div className="flex flex-col gap-2.5">
      {options.map((opt) => (
        <label
          key={opt}
          className="flex items-start gap-3 rounded-sw-md bg-sw-input-bg px-4 py-3 text-sm font-semibold text-sw-on-surface-variant has-checked:bg-sw-primary-soft has-checked:text-sw-primary"
        >
          <input type="checkbox" name="agreements" value={opt} required className="mt-0.5 h-4 w-4 shrink-0 accent-sw-primary" />
          {opt}
        </label>
      ))}
    </div>
  );
}
