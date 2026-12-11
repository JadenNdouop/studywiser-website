// Server-only helpers for the onboarding pages. Submissions are passed to the
// StudyWiser automation privately, so its address never appears in the browser.

const BASE = (process.env.ONBOARDING_AUTOMATION_URL || "https://n8n.studywiser.org/webhook").replace(/\/$/, "");
const KEY = process.env.ONBOARDING_AUTOMATION_KEY || "";

export const MAX_W9_BYTES = 4 * 1024 * 1024;

export function clean(value: FormDataEntryValue | null, max = 300) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Only references the automation issues (PAR-…, APP-…, TUT-…) are passed on. */
export function cleanRef(value: FormDataEntryValue | null) {
  const ref = clean(value, 80);
  return /^(PAR|APP|TUT)-[A-Za-z0-9-]{1,60}$/.test(ref) ? ref : "";
}

export function isEmail(value: string) {
  return /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(value);
}

/** True when every required statement was ticked, and nothing else was sent. */
export function allAgreed(sent: FormDataEntryValue[], required: string[]) {
  const ticked = new Set(sent.filter((v): v is string => typeof v === "string"));
  return ticked.size === required.length && required.every((r) => ticked.has(r));
}

export async function forward(path: string, body: BodyInit, contentType?: string) {
  if (!KEY) {
    console.error("ONBOARDING_AUTOMATION_KEY is not set, so onboarding submissions cannot be delivered.");
    return false;
  }
  const headers: Record<string, string> = { "x-studywiser-key": KEY };
  if (contentType) headers["content-type"] = contentType;
  try {
    const res = await fetch(`${BASE}/${path}`, { method: "POST", headers, body, cache: "no-store" });
    if (!res.ok) console.error(`Onboarding automation answered ${res.status} for ${path}.`);
    return res.ok;
  } catch (err) {
    console.error(`Onboarding automation could not be reached for ${path}.`, err);
    return false;
  }
}

export function reply(ok: boolean, message?: string, status = ok ? 200 : 502) {
  return Response.json({ ok, message }, { status });
}
