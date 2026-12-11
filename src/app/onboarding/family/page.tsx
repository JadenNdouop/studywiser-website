import { OnboardingDocument } from "@/components/OnboardingDocument";
import { AgreementChecks, OnboardingForm } from "@/components/OnboardingForm";
import { Field, TextInput } from "@/components/form";
import { Card } from "@/components/ui";
import { FAMILY_AGREEMENTS, FAMILY_DOCUMENTS } from "@/lib/onboarding/documents";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Family Onboarding — StudyWiser",
  description: "Read and sign the StudyWiser family onboarding forms.",
  robots: { index: false, follow: false },
};

export default async function FamilyOnboardingPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { ref } = await searchParams;
  return (
    <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold leading-[1.1] text-sw-on-surface sm:text-5xl">Family onboarding</h1>
        <p className="mt-5 text-lg leading-relaxed text-sw-on-surface-variant">
          Welcome to StudyWiser! Please read the Client Services Agreement, the Parent/Guardian Consent and
          Release, and the Payment Policy below, then fill in your details and sign at the bottom. It takes about
          10 minutes, and a signed PDF copy will be emailed to you.
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-6">
        <OnboardingDocument html={FAMILY_DOCUMENTS.agreement} label="Client Services Agreement" />
        <OnboardingDocument html={FAMILY_DOCUMENTS.consent} label="Parent/Guardian Consent and Release" />
        <OnboardingDocument html={FAMILY_DOCUMENTS.payment} label="Payment Policy Acknowledgment" />
      </div>

      <Card className="mt-10">
        <OnboardingForm
          action="/api/onboarding/family"
          submitLabel="Sign and submit"
          successTitle="Thank you! Your forms are signed."
          successSubtitle="A signed copy will arrive in your email within a few minutes."
        >
          <input type="hidden" name="ref" value={typeof ref === "string" ? ref : ""} />
          <Field label="Parent/guardian full legal name" required>
            <TextInput name="legalName" required autoComplete="name" />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Email address" required hint="The email we have on file for you">
              <TextInput name="email" type="email" required autoComplete="email" />
            </Field>
            <Field label="Phone number" required>
              <TextInput name="phone" type="tel" required autoComplete="tel" />
            </Field>
          </div>
          <Field label="Student name(s)" required hint="First and last name of each student">
            <TextInput name="studentNames" required />
          </Field>
          <Field label="Please confirm each statement" required>
            <AgreementChecks options={FAMILY_AGREEMENTS} />
          </Field>
          <Field label="Electronic signature: type your full legal name" required>
            <TextInput name="signature" required className="font-serif text-lg italic" />
          </Field>
        </OnboardingForm>
      </Card>
    </div>
  );
}
