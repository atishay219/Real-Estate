import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { APARTMENTS } from "@/data/apartments";

export default function ResidencesPage() {
  const featured = APARTMENTS.filter((apt) => apt.floorNumber === 10 || apt.floorNumber === 15);

  return (
    <div className="min-h-screen flex flex-col bg-charcoal text-ivory">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold mb-3">
            Residences Directory
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory mb-4">
            Featured Signature &amp; Crown Units
          </h1>
          <p className="text-sm text-stone mb-10 max-w-2xl">
            Explore our featured Level 10 and Level 15 residences below, or
            return to the interactive 3D building to inspect all 15 floors.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featured.map((apt) => (
              <div
                key={apt.id}
                className="border border-ivory/10 bg-charcoal-elevated/70 p-6 rounded-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-2xl text-ivory">{apt.unitCode}</span>
                    <span className="text-[11px] uppercase tracking-[0.2em] px-2.5 py-1 border border-gold/40 text-gold rounded-sm">
                      {apt.status}
                    </span>
                  </div>
                  <p className="text-xs uppercase tracking-[0.2em] text-stone mt-1">
                    {apt.tower} · Level {apt.floorNumber} · {apt.type}
                  </p>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-ivory/80">
                    <div>Area: {apt.superBuiltUpAreaSqFt} sq. ft.</div>
                    <div>Beds: {apt.bedrooms}</div>
                    <div>Baths: {apt.bathrooms}</div>
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-ivory/10 flex items-center justify-between">
                  <span className="text-sm text-gold">{apt.priceDisplay}</span>
                  <Link
                    href="/"
                    className="text-[11px] uppercase tracking-[0.2em] text-ivory hover:text-gold"
                  >
                    View in 3D →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
