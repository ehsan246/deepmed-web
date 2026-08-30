import Section from "@/components/Section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "...",
};

export default function PrivacyPolicy() {
  return (
    <main>
      <Section className="prose prose-slate max-w-3xl">
        <h1 className="font-heading text-3xl font-bold text-ink">
          Privacy Policy
        </h1>
        <p className="mt-6 text-muted">
          [Paste your existing Privacy Policy content here — we can pull and
          clean up the real text from the live site whenever you're ready.]
        </p>
      </Section>
    </main>
  );
}