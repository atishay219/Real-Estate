import Link from "next/link";
import { BUILDING_INFO } from "@/data/building";

export function Footer() {
  return (
    <footer className="border-t border-ivory/10 bg-charcoal py-14 px-4 sm:px-8">
      <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <p className="font-serif text-2xl tracking-[0.2em] text-ivory">
            AURELLE RESIDENCES
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.24em] text-gold">
            {BUILDING_INFO.tagline}
          </p>
          <p className="mt-4 text-sm text-stone leading-relaxed max-w-sm">
            {BUILDING_INFO.location}. Pre-completion luxury twin-tower
            development crafted by {BUILDING_INFO.architect}.
          </p>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold mb-4">
            Navigation
          </p>
          <ul className="space-y-2.5 text-sm text-ivory/75">
            <li>
              <Link href="/" className="hover:text-gold transition-colors">
                Interactive 3D Showcase
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-gold transition-colors">
                Architectural Vision
              </Link>
            </li>
            <li>
              <Link href="/residences" className="hover:text-gold transition-colors">
                Residence Collection
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-gold transition-colors">
                Private Sales Gallery
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-gold mb-4">
            Private Concierge
          </p>
          <p className="text-sm text-ivory/80">{BUILDING_INFO.salesEmail}</p>
          <p className="text-sm text-ivory/80 mt-1">{BUILDING_INFO.salesPhone}</p>
          <p className="text-xs text-stone mt-4">
            Estimated Completion: {BUILDING_INFO.completion}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl mt-12 pt-6 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone">
        <p>© 2026 Aurelle Residences. Fictional Luxury Development Showcase.</p>
        <p>
          All residence availability, dimensions, and imagery are illustrative
          pre-completion representations.
        </p>
      </div>
    </footer>
  );
}
