"use client";

import dynamic from "next/dynamic";
import { Building2, Compass, Layers, ShieldCheck, Sparkles, Trees } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { HeroSection } from "@/components/hero/HeroSection";
import { ApartmentDetails } from "@/components/apartment/ApartmentDetails";
import { BookingForm } from "@/components/booking/BookingForm";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";
import { BUILDING_INFO } from "@/data/building";
import { usePropertyStore } from "@/store/propertyStore";

const FloorScene = dynamic(
  () => import("@/components/floor-view/FloorScene").then((m) => m.FloorScene),
  { ssr: false }
);

const PanoramaViewer = dynamic(
  () => import("@/components/tour/PanoramaViewer").then((m) => m.PanoramaViewer),
  { ssr: false }
);

const HIGHLIGHTS = [
  {
    icon: Building2,
    title: "Twin Sculpted Towers",
    text: "Fifteen residential levels across East and West towers anchored by a double-height limestone podium.",
  },
  {
    icon: Layers,
    title: "Four Corner-Focused Layouts",
    text: "Expansive 2- and 3-bedroom floor plates engineered for cross-ventilation and panoramic harbour light.",
  },
  {
    icon: Trees,
    title: "Botanical Grounds",
    text: "Landscaped pedestrian pathways, reflective water courts, and curated native greenery at street level.",
  },
  {
    icon: Sparkles,
    title: "Rooftop Sky Deck",
    text: "Private infinity pool, architectural timber pergola, and resident thermal spa overlooking the skyline.",
  },
  {
    icon: Compass,
    title: "Solar Orientation",
    text: "Deep cantilevered balconies and recessed acoustic glazing calibrated for natural light throughout the day.",
  },
  {
    icon: ShieldCheck,
    title: "Private Valet & Concierge",
    text: "Discreet porte-cochère arrival, EV-ready underground parking, and 24/7 dedicated residential concierge.",
  },
];

export default function HomePage() {
  const openBooking = usePropertyStore((s) => s.openBooking);
  const closeBooking = usePropertyStore((s) => s.closeBooking);
  const isBookingOpen = usePropertyStore((s) => s.isBookingOpen);
  const activeView = usePropertyStore((s) => s.activeView);

  return (
    <div className="min-h-screen flex flex-col bg-charcoal text-ivory">
      <LoadingScreen />
      <Navbar />
      {activeView === "floor" && <FloorScene />}
      {activeView === "apartment" && <ApartmentDetails />}
      {activeView === "tour" && <PanoramaViewer />}

      <Modal
        isOpen={isBookingOpen}
        onClose={closeBooking}
        subtitle="Aurelle Residences · Private Advisory"
        title="Book a Private Viewing"
      >
        <BookingForm />
      </Modal>

      <main className="flex-1">
        <HeroSection />

        <section id="about" className="py-24 px-4 sm:px-8 border-t border-ivory/10">
          <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold mb-3">
                Architectural Vision
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-ivory leading-tight">
                Crafted Around Natural Light &amp; Quiet Permanence
              </h2>
            </div>
            <div className="lg:col-span-6 space-y-5 text-ivory/75 text-sm sm:text-base leading-relaxed">
              <p>
                Designed by {BUILDING_INFO.architect}, Aurelle Residences
                pairs warm travertine, brushed champagne bronze, and
                floor-to-ceiling low-iron glass to frame uninterrupted views of
                the waterfront and botanical courtyard.
              </p>
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-ivory/10">
                <div>
                  <p className="font-serif text-3xl text-gold">{BUILDING_INFO.totalTowers}</p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-stone mt-1">
                    Residential Towers
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-gold">{BUILDING_INFO.totalFloors}</p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-stone mt-1">
                    Elevated Levels
                  </p>
                </div>
                <div>
                  <p className="font-serif text-3xl text-gold">{BUILDING_INFO.totalResidences}</p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-stone mt-1">
                    Private Residences
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="architecture"
          className="py-24 px-4 sm:px-8 bg-charcoal-elevated/40 border-t border-ivory/10"
        >
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl mb-14">
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold mb-3">
                Design &amp; Amenities
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-ivory">
                Every Detail Considered
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} className="p-7 hover:border-gold/40 transition-colors">
                    <Icon className="w-6 h-6 text-gold mb-5" strokeWidth={1.5} />
                    <h3 className="font-serif text-2xl text-ivory mb-2">{item.title}</h3>
                    <p className="text-sm text-stone leading-relaxed">{item.text}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="residences" className="py-24 px-4 sm:px-8 border-t border-ivory/10">
          <div className="mx-auto max-w-7xl flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-gold mb-3">
                The Collection
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-ivory">
                Curated Floor Plates
              </h2>
            </div>
            <p className="text-sm text-stone max-w-md leading-relaxed">
              Four distinct residences per level—from 1,340 sq. ft. two-bedroom
              suites to 1,920 sq. ft. dual-aspect corner homes.
            </p>
          </div>

          <div className="mx-auto max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { slot: "A", title: "3 Bed Corner", area: "1,850 sq. ft.", facing: "North-East" },
              { slot: "B", title: "2 Bed Premium", area: "1,340 sq. ft.", facing: "East" },
              { slot: "C", title: "3 Bed Premium", area: "1,920 sq. ft.", facing: "South-West" },
              { slot: "D", title: "2 Bed Corner", area: "1,410 sq. ft.", facing: "North-West" },
            ].map((res) => (
              <Card key={res.slot} className="p-6 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gold">
                    Residence {res.slot}
                  </span>
                  <h3 className="font-serif text-2xl text-ivory mt-2">{res.title}</h3>
                  <p className="text-sm text-stone mt-3">Area: {res.area}</p>
                  <p className="text-sm text-stone mt-1">Aspect: {res.facing}</p>
                </div>
                <a
                  href="#"
                  className="mt-6 text-[11px] uppercase tracking-[0.22em] text-gold hover:text-gold-soft"
                >
                  Inspect on 3D Model →
                </a>
              </Card>
            ))}
          </div>
        </section>

        <section id="contact" className="py-24 px-4 sm:px-8 border-t border-ivory/10 bg-charcoal-elevated/30">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-gold mb-3">
              Private Appointments
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-ivory">
              Schedule a Private Viewing
            </h2>
            <p className="mt-4 text-sm sm:text-base text-stone max-w-xl mx-auto leading-relaxed">
              Experience the architectural scale model, material palette, and
              private residence walkthroughs with our senior sales advisors.
            </p>
            <div className="mt-8 flex justify-center">
              <Button size="lg" onClick={() => openBooking(null)}>
                Book a Viewing
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
