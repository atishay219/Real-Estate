"use client";

import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface BookingSuccessProps {
  message: string;
  apartmentLabel?: string;
  floorLabel?: string;
  preferredDate: string;
  partial?: boolean;
  onClose: () => void;
}

export function BookingSuccess({
  message,
  apartmentLabel,
  floorLabel,
  preferredDate,
  partial,
  onClose,
}: BookingSuccessProps) {
  return (
    <div className="py-6 text-center space-y-5">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-gold">
        <CheckCircle2 className="w-7 h-7" />
      </div>

      <div>
        <p className="text-[10px] uppercase tracking-[0.26em] text-gold">
          Inquiry Received
        </p>
        <h3 className="font-serif text-3xl text-ivory mt-1">
          Thank You for Your Request
        </h3>
        <p className="mt-3 text-sm text-ivory/80 max-w-md mx-auto leading-relaxed">
          {message}
        </p>
      </div>

      <div className="mx-auto max-w-sm rounded-sm border border-ivory/15 bg-charcoal/80 p-4 text-left text-xs space-y-2">
        {apartmentLabel && (
          <div className="flex justify-between">
            <span className="text-stone">Selected Residence</span>
            <span className="text-gold font-medium">{apartmentLabel}</span>
          </div>
        )}
        {floorLabel && (
          <div className="flex justify-between">
            <span className="text-stone">Selected Floor</span>
            <span className="text-ivory">{floorLabel}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-stone">Requested Date</span>
          <span className="text-ivory">{preferredDate}</span>
        </div>
      </div>

      {partial && (
        <p className="text-xs text-gold-soft max-w-md mx-auto">
          Our sales team has received your inquiry. A confirmation copy could
          not be delivered to your inbox at this moment.
        </p>
      )}

      <p className="text-[11px] text-stone max-w-md mx-auto">
        A private sales advisor will contact you to confirm appointment
        availability.
      </p>

      <div className="pt-2">
        <Button size="md" variant="primary" onClick={onClose}>
          Return to Showcase
        </Button>
      </div>
    </div>
  );
}
