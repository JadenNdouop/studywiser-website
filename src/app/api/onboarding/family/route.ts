import { FAMILY_AGREEMENTS, FAMILY_DOCUMENTS } from "@/lib/onboarding/documents";
import { allAgreed, clean, cleanRef, forward, isEmail, reply } from "@/lib/onboarding/forward";

export async function POST(request: Request) {
  const form = await request.formData();
  const data = {
    ref: cleanRef(form.get("ref")),
    legalName: clean(form.get("legalName"), 120),
    email: clean(form.get("email"), 200).toLowerCase(),
    phone: clean(form.get("phone"), 40),
    studentNames: clean(form.get("studentNames"), 300),
    signature: clean(form.get("signature"), 120),
    agreements: FAMILY_AGREEMENTS,
    documents: FAMILY_DOCUMENTS,
  };
  if (!data.legalName || !isEmail(data.email) || !data.phone || !data.studentNames || !data.signature) {
    return reply(false, "Please fill in every field.", 400);
  }
  if (!allAgreed(form.getAll("agreements"), FAMILY_AGREEMENTS)) {
    return reply(false, "Please tick all four statements.", 400);
  }
  const ok = await forward("sw-family-onboarding", JSON.stringify(data), "application/json");
  return reply(ok);
}
