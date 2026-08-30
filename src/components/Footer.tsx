export default function Footer() {
  return (
    <footer className="border-t border-border bg-slate text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:grid-cols-3">
        <div>
          <h3 className="font-heading font-semibold">Contact Us</h3>
          <p className="mt-3 text-sm text-white/70">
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
          <h3 className="font-heading font-semibold">Our Links</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li><a href="/about-us" className="hover:text-teal-light">About Us</a></li>
            <li><a href="/services" className="hover:text-teal-light">Services</a></li>
            <li><a href="/testimonials" className="hover:text-teal-light">Testimonials</a></li>
            <li><a href="/privacy-policy" className="hover:text-teal-light">Privacy Policy</a></li>
            <li><a href="/refund-policy" className="hover:text-teal-light">Refund Policy</a></li>
            <li><a href="/delivery-policy" className="hover:text-teal-light">Delivery Policy</a></li>
          </ul>
        </div>

        <div>
          <h3 className="font-heading font-semibold">Social Media</h3>
          <ul className="mt-3 space-y-2 text-sm text-white/70">
            <li>
              <a href="https://www.youtube.com/@DeepMed-i4c" className="hover:text-teal-light">
                YouTube
              </a>
            </li>
            <li>
              <a href="https://www.facebook.com/people/DeepMed/61588489012489/" className="hover:text-teal-light">
                Facebook
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-6 text-center text-xs text-white/50">
        Copyright © 2026 · DeepMed · All rights reserved
      </div>
    </footer>
  );
}