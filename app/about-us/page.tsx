import Section from "@/components/Section";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "...",
};

export default function AboutUs() {
  return (
    <main>
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h1 className="font-heading text-4xl font-bold text-ink">
              About DeepMed
            </h1>
            <p className="mt-6 text-muted">
              DeepMed is a healthcare-focused technology company dedicated to
              implementing information and communication technology (ICT) in
              the health industry across Bangladesh. We build software that
              healthcare providers can rely on — from hospital information
              systems to patient-facing applications — with the goal of
              making care more efficient, accurate, and accessible.
            </p>
          </div>
          <ImagePlaceholder label="Team / Office Image" aspect="aspect-[4/3]" />
        </div>
      </Section>
    </main>
  );
}