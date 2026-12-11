import { W9_CERTIFY } from "@/lib/onboarding/documents";
import { MAX_W9_BYTES, clean, cleanRef, forward, isEmail, reply } from "@/lib/onboarding/forward";

const ALLOWED = /\.(pdf|jpe?g|png|heic)$/i;

// The W-9 file is passed straight to the automation, which saves it to a private
// Drive folder. Nothing inside the file is read or kept by the website.
export async function POST(request: Request) {
  const form = await request.formData();
  const ref = cleanRef(form.get("ref"));
  const legalName = clean(form.get("legalName"), 120);
  const email = clean(form.get("email"), 200).toLowerCase();
  const file = form.get("w9File");
  if (!legalName || !isEmail(email)) return reply(false, "Please fill in your name and email.", 400);
  if (form.get("certify") !== W9_CERTIFY) return reply(false, "Please tick the confirmation box.", 400);
  if (!(file instanceof File) || file.size === 0) return reply(false, "Please choose your W-9 file.", 400);
  if (!ALLOWED.test(file.name)) return reply(false, "Please upload a PDF, JPG, PNG or HEIC file.", 400);
  if (file.size > MAX_W9_BYTES) return reply(false, "That file is over 4 MB. Please upload a smaller PDF or photo.", 400);

  const out = new FormData();
  out.set("ref", ref);
  out.set("legalName", legalName);
  out.set("email", email);
  out.set("certify", W9_CERTIFY);
  out.set("w9File", file, file.name);
  const ok = await forward("sw-tutor-w9", out);
  return reply(ok);
}
