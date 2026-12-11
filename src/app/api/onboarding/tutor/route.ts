import { PAYOUT_METHODS, TUTOR_AGREEMENTS, TUTOR_DOCUMENTS } from "@/lib/onboarding/documents";
import { allAgreed, clean, cleanRef, forward, isEmail, reply } from "@/lib/onboarding/forward";

export async function POST(request: Request) {
  const form = await request.formData();
  const data = {
    ref: cleanRef(form.get("ref")),
    legalName: clean(form.get("legalName"), 120),
    email: clean(form.get("email"), 200).toLowerCase(),
    phone: clean(form.get("phone"), 40),
    payoutMethod: clean(form.get("payoutMethod"), 20),
    payoutHandle: clean(form.get("payoutHandle"), 120),
    signature: clean(form.get("signature"), 120),
    agreements: TUTOR_AGREEMENTS,
    documents: TUTOR_DOCUMENTS,
  };
  if (!data.legalName || !isEmail(data.email) || !data.phone || !data.payoutHandle || !data.signature) {
    return reply(false, "Please fill in every field.", 400);
  }
  if (!PAYOUT_METHODS.includes(data.payoutMethod)) {
    return reply(false, "Please choose how you would like to be paid.", 400);
  }
  if (!allAgreed(form.getAll("agreements"), TUTOR_AGREEMENTS)) {
    return reply(false, "Please tick all four statements.", 400);
  }
  const ok = await forward("sw-tutor-onboarding", JSON.stringify(data), "application/json");
  return reply(ok);
}
