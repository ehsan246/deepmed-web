import Section from "@/components/Section";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description: "...",
};

export default function Services() {
  return (
    <main>
      <Section>
        <div className="text-center">
          <h1 className="font-heading text-4xl font-bold text-ink">
            Our Services
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Comprehensive digital solutions built specifically for the
            healthcare industry.
          </p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.title}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </Section>
    </main>
  );
}