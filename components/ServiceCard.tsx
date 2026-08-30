import { Service } from "@/data/services";

import ImagePlaceholder from "./ImagePlaceholder";

export default function ServiceCard({ title, description }: Service) {
  return (
    <article className="rounded-2xl border border-border bg-white p-6 transition hover:border-teal">
      <ImagePlaceholder label="Image" aspect="aspect-video" className="rounded-none" />
      <h3 className="mt-4 font-heading text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
    </article>
  );
}


