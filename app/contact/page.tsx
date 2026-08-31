import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the DeepMed team.",
};

export default function Contact() {
  return (
    <main>
      <Section>
        <h1 className="text-center font-heading text-4xl font-bold text-ink">
          Contact Us
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted">
          Have a question or want to work with us? Send a message and we'll
          get back to you.
        </p>
        <div className="mt-12">
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}