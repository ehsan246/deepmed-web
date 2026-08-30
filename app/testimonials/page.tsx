import Section from "@/components/Section";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "...",
};

interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Client Name",
    role: "Role, Organization",
    quote: "Placeholder testimonial — real quotes to be added later.",
  },
];

export default function Testimonials() {
  return (
    <main>
      <Section>
        <h1 className="text-center font-heading text-4xl font-bold text-ink">
          Testimonials
        </h1>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-border bg-white p-6">
              <ImagePlaceholder label="Avatar" className="h-14 w-14" aspect="aspect-square" />
              <p className="mt-4 text-sm text-muted">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-4 text-sm font-semibold text-ink">{t.name}</p>
              <p className="text-xs text-muted">{t.role}</p>
            </div>
          ))}
        </div>
      </Section>
    </main>
  );
}