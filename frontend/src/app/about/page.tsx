import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BUILDING_INFO } from "@/data/building";

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-charcoal text-ivory">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold mb-3">
            About Aurelle Residences
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl text-ivory mb-8">
            Architectural Elegance at {BUILDING_INFO.location}
          </h1>
          <p className="text-base text-ivory/80 leading-relaxed mb-6">
            Conceived by {BUILDING_INFO.architect}, Aurelle Residences brings
            together two sculpted residential towers, a private landscaped
            sanctuary, and sky-level wellness amenities.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {BUILDING_INFO.amenities.map((amenity) => (
              <div
                key={amenity}
                className="border border-ivory/10 bg-charcoal-elevated/60 px-5 py-4 rounded-sm text-sm text-beige"
              >
                {amenity}
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/"
              className="text-xs uppercase tracking-[0.22em] text-gold hover:text-gold-soft"
            >
              ← Return to 3D Interactive Model
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
