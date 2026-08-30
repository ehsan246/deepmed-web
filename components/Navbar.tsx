import ImagePlaceholder from "./ImagePlaceholder";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="flex items-center gap-2">
  <ImagePlaceholder label="Logo" className="h-10 w-10" aspect="aspect-square" />
  <span className="font-heading text-lg font-bold text-ink">DeepMed</span>
</a>
        <div className="hidden items-center gap-6 text-sm text-muted sm:flex">
          <a href="/" className="hover:text-teal">Home</a>
          <a href="/about-us" className="hover:text-teal">About Us</a>
          <a href="https://rxai.deepmedbd.org" className="hover:text-teal">RXAI</a>
          <a href="/blog" className="hover:text-teal">Blog</a>
        </div>
        <a
          href="/contact"
          className="rounded-full bg-teal px-5 py-2 text-sm font-medium text-white transition hover:bg-teal-light"
        >
          Contact Us
        </a>
      </nav>
    </header>
  );
}