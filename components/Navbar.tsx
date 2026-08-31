import Link from "next/link";
import ImagePlaceholder from "./ImagePlaceholder";
import MobileNav from "./MobileNav";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-paper/90 backdrop-blur">
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <ImagePlaceholder label="Logo" className="h-10 w-10" aspect="aspect-square" />
          <span className="font-heading text-lg font-bold text-ink">DeepMed</span>
        </Link>

        <div className="hidden items-center gap-6 text-sm text-muted sm:flex">
          <Link href="/" className="hover:text-teal">Home</Link>
          <Link href="/about-us" className="hover:text-teal">About Us</Link>
          <Link href="/services" className="hover:text-teal">Services</Link>
          <Link href="https://rxai.deepmedbd.org" className="hover:text-teal">RXAI</Link>
          <Link href="/blog" className="hover:text-teal">Blog</Link>
        </div>

        <Link
          href="/contact"
          className="hidden rounded-full bg-teal px-5 py-2 text-sm font-medium text-white transition hover:bg-teal-light sm:block"
        >
          Contact Us
        </Link>

        <MobileNav />
      </nav>
    </header>
  );
}