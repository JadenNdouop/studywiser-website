import { OnboardingDocument } from "@/components/OnboardingDocument";
import { AgreementChecks, OnboardingForm } from "@/components/OnboardingForm";
import { Field, RadioGroup, TextInput } from "@/components/form";
import { Card } from "@/components/ui";
import { PAYOUT_METHODS, TUTOR_AGREEMENTS, TUTOR_DOCUMENTS } from "@/lib/onboarding/documents";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tutor Onboarding — StudyWiser",
  description: "Read and sign the StudyWiser tutor onboarding packet.",
  robots: { index: false, follow: false },
};

export default async function TutorOnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { ref } = await searchParams;
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold leading-[1.1] text-sw-on-surface sm:text-5xl">Tutor onboarding</h1>
        <p className="mt-5 text-lg leading-relaxed text-sw-on-surface-variant">
          Welcome to StudyWiser! Please read the Independent Contractor Agreement and Tutor Code of Conduct below,
          then fill in your details and sign at the bottom. It takes about 10 minutes, and a signed PDF copy will be
          emailed to you.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-6">
        <OnboardingDocument html={TUTOR_DOCUMENTS.agreement} label="Independent Contractor Agreement" />
        <OnboardingDocument html={TUTOR_DOCUMENTS.conduct} label="Tutor Code of Conduct" />
      </div>

      <Card className="mt-10">
        <OnboardingForm
          action="/api/onboarding/tutor"
          submitLabel="Sign and submit"
          successTitle="Thank you! Your packet is signed."
          successSubtitle="A signed copy will arrive in your email within a few minutes, with your next steps."
        >
          <input type="hidden" name="ref" value={typeof ref === "string" ? ref : ""} />
          <Field label="Full legal name" required>
            <TextInput name="legalName" required autoComplete="name" />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Email address" required hint="The email you applied with">
              <TextInput name="email" type="email" required autoComplete="email" />
            </Field>
            <Field label="Phone number" required>
              <TextInput name="phone" type="tel" required autoComplete="tel" />
            </Field>
          </div>
          <Field label="How would you like to be paid?" required>
            <RadioGroup name="payoutMethod" options={PAYOUT_METHODS} />
          </Field>
          <Field label="Payout handle" required hint="The email, phone number or username for that method">
            <TextInput name="payoutHandle" required />
          </Field>
          <Field label="Please confirm each statement" required>
            <AgreementChecks options={TUTOR_AGREEMENTS} />
          </Field>
          <Field label="Electronic signature: type your full legal name" required>
            <TextInput name="signature" required className="font-serif text-lg italic" />
          </Field>
        </OnboardingForm>
      </Card>
    </div>
  );
}
