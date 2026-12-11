import { OnboardingForm } from "@/components/OnboardingForm";
import { Field, TextInput } from "@/components/form";
import { Card } from "@/components/ui";
import { W9_CERTIFY } from "@/lib/onboarding/documents";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tutor W-9 — StudyWiser",
  description: "Upload your IRS Form W-9 to StudyWiser.",
  robots: { index: false, follow: false },
};

const MAX_BYTES = 4 * 1024 * 1024;

export default async function TutorW9Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { ref } = await searchParams;
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold leading-[1.1] text-sw-on-surface sm:text-5xl">Upload your W-9</h1>
        <p className="mt-5 text-lg leading-relaxed text-sw-on-surface-variant">It takes about 5 minutes.</p>
      </div>

      <Card className="mt-10 text-[15px] leading-relaxed text-sw-on-surface-variant">
        <p>
          As an independent contractor, StudyWiser needs a completed IRS Form W-9 on file before we can pay you. We
          use it only to file Form 1099-NEC with the IRS at the end of the year when required.
        </p>
        <ol className="mt-4 list-decimal space-y-2 pl-6">
          <li>
            Download the official form from the IRS:{" "}
            <a href="https://www.irs.gov/pub/irs-pdf/fw9.pdf" target="_blank" rel="noreferrer" className="font-semibold text-sw-primary underline">
              irs.gov/pub/irs-pdf/fw9.pdf
            </a>
          </li>
          <li>
            Fill it in: line 1 is your legal name, on line 3a check <b>Individual/sole proprietor</b>, add your
            address, and enter your Social Security number (or EIN) in Part I.
          </li>
          <li>Sign and date Part II.</li>
          <li>Save it as a PDF, or take a clear photo, and upload it below (4 MB at most).</li>
        </ol>
        <p className="mt-4">
          <b className="text-sw-on-surface">Your privacy:</b> your W-9 is saved to a private StudyWiser Google Drive
          folder that only the owner can open, and it is not kept anywhere else. Please do not email your W-9 or send
          your Social Security number by text.
        </p>
      </Card>

      <Card className="mt-8">
        <OnboardingForm
          action="/api/onboarding/w9"
          submitLabel="Upload W-9"
          successTitle="Thank you! Your W-9 was received."
          successSubtitle="It was saved privately. You will get a confirmation email shortly."
          maxFileBytes={MAX_BYTES}
        >
          <input type="hidden" name="ref" value={typeof ref === "string" ? ref : ""} />
          <Field label="Full legal name (as on line 1 of your W-9)" required>
            <TextInput name="legalName" required autoComplete="name" />
          </Field>
          <Field label="Email address" required hint="The email you use with StudyWiser">
            <TextInput name="email" type="email" required autoComplete="email" />
          </Field>
          <Field label="Your completed, signed W-9 (PDF or photo)" required>
            <input
              type="file"
              name="w9File"
              required
              accept=".pdf,.jpg,.jpeg,.png,.heic"
              className="w-full rounded-sw-md border border-sw-outline/40 bg-sw-input-bg px-4 py-3 text-[15px] text-sw-on-surface file:mr-4 file:rounded-sw-full file:border-0 file:bg-sw-primary-soft file:px-4 file:py-2 file:font-bold file:text-sw-primary"
            />
          </Field>
          <label className="flex items-start gap-3 rounded-sw-md bg-sw-input-bg px-4 py-3 text-sm font-semibold text-sw-on-surface-variant has-checked:bg-sw-primary-soft has-checked:text-sw-primary">
            <input type="checkbox" name="certify" value={W9_CERTIFY} required className="mt-0.5 h-4 w-4 shrink-0 accent-sw-primary" />
            {W9_CERTIFY}
          </label>
        </OnboardingForm>
      </Card>
    </div>
  );
}
