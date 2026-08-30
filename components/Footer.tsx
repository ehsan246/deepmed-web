import ImagePlaceholder from "./ImagePlaceholder";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-slate text-paper">
      <div className="mx-auto max-w-6xl px-6 pt-16">
  <ImagePlaceholder label="Logo" className="h-10 w-10" aspect="aspect-squfare" />
</div>
<div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 sm:grid-cols-3">
        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-teal-light">
            Contact Us
          </h3>
          <p className="mt-3 text-sm text-paper/80">
            Floor #5, House #163/D, Road #3, Mohammadia Housing Limited,
            Mohammadpur, Dhaka-1207.
          </p>
          <p className="mt-2 text-sm">
            <a href="tel:+8801795901530" className="hover:text-teal-light">
              +880 1795 901530
            </a>
          </p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-teal-light">
            Our Links
          </h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-paper/80">
            <a href="/about-us" className="hover:text-teal-light">About Us</a>
            <a href="/services" className="hover:text-teal-light">Services</a>
            <a href="/testimonials" className="hover:text-teal-light">Testimonials</a>
            <a href="/privacy-policy" className="hover:text-teal-light">Privacy Policy</a>
            <a href="/refund-policy" className="hover:text-teal-light">Refund Policy</a>
            <a href="/delivery-policy" className="hover:text-teal-light">Delivery Policy</a>
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wide text-teal-light">
            Social Media
          </h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-paper/80">
            <a href="https://www.youtube.com/@DeepMed-i4c" className="hover:text-teal-light">
              YouTube
            </a>
            <a href="https://www.facebook.com/people/DeepMed/61588489012489/" className="hover:text-teal-light">
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-paper/60">
        Copyright © 2026 · DeepMed · All rights reserved
      </div>
    </footer>
  );
}