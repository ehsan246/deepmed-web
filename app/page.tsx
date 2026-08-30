import Section from "@/components/Section";
import ServiceCard from "@/components/ServiceCard";
import { services } from "@/data/services";
import { whyChoose } from "@/data/whyChoose";
import ImagePlaceholder from "@/components/ImagePlaceholder";

export default function Home() {
  return (
    <>

      <main>
        <Section>
  <div className="grid items-center gap-12 lg:grid-cols-2">
    <div>
      <h1 className="font-heading text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Digital Technology for Smarter Healthcare
      </h1>
      <p className="mt-6 text-lg text-muted">
        DeepMed IT Solutions specializes in healthcare-focused digital
        solutions that improve clinical workflows, data management, and
        patient outcomes through secure and scalable technology.
      </p>
      <p className="mt-4 text-muted">
        We are a technology company focused on implementing information
        and communication technology (ICT) in the health industry to
        drive innovation, efficiency, and quality improvements in
        healthcare delivery across Bangladesh.
      </p>
    </div>
    <ImagePlaceholder label="Hero Image" aspect="aspect-[4/3]" />
  </div>
</Section>

        <Section className="bg-white text-center">
          <h2 className="font-heading text-3xl font-bold text-ink">
            Our Mission
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            To empower healthcare providers, hospitals, and medical
            organizations with reliable software solutions that enhance
            efficiency, accuracy, and continuity of care.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            To develop and deliver high-impact digital solutions that
            strengthen healthcare systems, improve doctor and patient
            experience, and support sustainable healthcare transformation.
          </p>
        </Section>

        <Section>
          <div className="text-center">
            <h2 className="font-heading text-3xl font-bold text-ink">
              What We Offer
            </h2>
            <p className="mt-2 text-muted">We are a leading software company.</p>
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

        <Section className="bg-white">
          <h2 className="text-center font-heading text-3xl font-bold text-ink">
            Why Choose DeepMed
          </h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {whyChoose.map(
              (item: { title: string; description: string }) => (
                <div key={item.title} className="flex gap-4">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-teal" />
                  <div>
                    <h3 className="font-heading font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-muted">{item.description}</p>
                  </div>
                </div>
              )
            )}
          </div>
        </Section>
      </main>

    </>
  );
}