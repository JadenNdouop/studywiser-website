import { forDisplay } from "@/lib/onboarding/documents";

// Shows one signing document (fixed text from src/lib/onboarding/documents.ts) in a scrollable panel.
export function OnboardingDocument({ html, label }: { html: string; label: string }) {
  return (
    <section
      aria-label={label}
      tabIndex={0}
      className="max-h-[32rem] overflow-y-auto rounded-sw-md border border-sw-outline/40 bg-sw-card px-6 py-5 text-[15px] leading-relaxed text-sw-on-surface-variant
        [&_b]:text-sw-on-surface [&_h1]:mb-3 [&_h1]:text-center [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-sw-on-surface
        [&_h2]:mb-2 [&_h2]:mt-5 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-sw-on-surface [&_h3]:mb-2 [&_h3]:mt-5 [&_h3]:font-bold [&_h3]:text-sw-on-surface
        [&_hr]:my-4 [&_hr]:border-sw-outline/30 [&_li]:mb-1.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:my-2.5 [&_ul]:list-disc [&_ul]:pl-6"
      dangerouslySetInnerHTML={{ __html: forDisplay(html) }}
    />
  );
}
