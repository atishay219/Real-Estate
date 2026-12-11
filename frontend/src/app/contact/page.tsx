import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BUILDING_INFO } from "@/data/building";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-charcoal text-ivory">
      <Navbar />
      <main className="flex-1 pt-32 pb-24 px-4 sm:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-gold mb-3">
            Private Sales Gallery
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl text-ivory mb-6">
            Connect With Our Advisory Team
          </h1>
          <div className="border border-ivory/10 bg-charcoal-elevated/70 p-8 rounded-sm space-y-4">
            <p className="text-sm text-ivory/80">
              <span className="text-gold uppercase tracking-[0.18em] text-xs block mb-1">
                Location
              </span>
              {BUILDING_INFO.location}
            </p>
            <p className="text-sm text-ivory/80">
              <span className="text-gold uppercase tracking-[0.18em] text-xs block mb-1">
                Direct Email
              </span>
              {BUILDING_INFO.salesEmail}
            </p>
            <p className="text-sm text-ivory/80">
              <span className="text-gold uppercase tracking-[0.18em] text-xs block mb-1">
                Telephone
              </span>
              {BUILDING_INFO.salesPhone}
            </p>
            <div className="pt-4">
              <Link
                href="/"
                className="text-xs uppercase tracking-[0.22em] text-gold hover:text-gold-soft"
              >
                Open Interactive Viewing Form on Home Page →
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
