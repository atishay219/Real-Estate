"use client";

import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [progress, setProgress] = useState(18);
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setProgress(64), 180);
    const timer2 = setTimeout(() => setProgress(100), 480);
    const timer3 = setTimeout(() => setFading(true), 780);
    const timer4 = setTimeout(() => setVisible(false), 1180);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal transition-opacity duration-400 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <p className="font-serif text-3xl sm:text-5xl tracking-[0.26em] text-ivory">
        AURELLE RESIDENCES
      </p>
      <p className="mt-3 text-xs uppercase tracking-[0.3em] text-gold">
        Preparing your experience...
      </p>
      <div className="mt-8 w-56 h-[2px] bg-ivory/10 overflow-hidden rounded-full">
        <div
          className="h-full bg-gold transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
