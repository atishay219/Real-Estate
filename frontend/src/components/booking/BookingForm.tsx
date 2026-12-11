"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BookingSuccess } from "@/components/booking/BookingSuccess";
import { getApartmentById } from "@/data/apartments";
import { getFloorById } from "@/data/floors";
import { submitBooking } from "@/lib/api";
import { validateBookingForm, type BookingFieldErrors } from "@/lib/validation";
import { usePropertyStore } from "@/store/propertyStore";

interface BookingFormProps {
  onSuccessClose?: () => void;
}

export function BookingForm({ onSuccessClose }: BookingFormProps) {
  const selectedApartmentId = usePropertyStore((s) => s.selectedApartmentId);
  const selectedFloorId = usePropertyStore((s) => s.selectedFloorId);
  const closeBooking = usePropertyStore((s) => s.closeBooking);

  const apartment = getApartmentById(selectedApartmentId);
  const floor = getFloorById(selectedFloorId);

  const [todayIso, setTodayIso] = useState("");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    setTodayIso(today);
    setPreferredDate((prev) => prev || today);
  }, []);
  const [message, setMessage] = useState(
    apartment
      ? `I would like to schedule a private viewing for Residence ${apartment.unitCode} (${apartment.type}).`
      : "I would like to schedule a private architectural tour and residence viewing."
  );
  const [website, setWebsite] = useState("");

  const [errors, setErrors] = useState<BookingFieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successData, setSuccessData] = useState<{
    message: string;
    partial?: boolean;
  } | null>(null);

  const apartmentLabel = apartment
    ? `${apartment.unitCode} (${apartment.type})`
    : undefined;
  const floorLabel = apartment ? `Level ${apartment.floorNumber}` : floor.label;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const payload = {
      fullName,
      email,
      phone,
      preferredDate,
      message,
      apartmentId: apartment?.id,
      apartmentLabel,
      floorId: floor.id,
      floorLabel,
      website,
    };

    const validationErrors = validateBookingForm(payload);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const res = await submitBooking(payload);
      setSuccessData({ message: res.message, partial: res.partial });
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to submit your request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (successData) {
    return (
      <BookingSuccess
        message={successData.message}
        partial={successData.partial}
        apartmentLabel={apartmentLabel}
        floorLabel={floorLabel}
        preferredDate={preferredDate}
        onClose={() => {
          setSuccessData(null);
          if (onSuccessClose) onSuccessClose();
          else closeBooking();
        }}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {apartment && (
        <div className="rounded-sm border border-gold/30 bg-gold/10 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div>
            <span className="text-gold uppercase tracking-[0.2em] block text-[10px]">
              Selected Property
            </span>
            <span className="text-ivory font-medium">
              {apartment.unitCode} — {apartment.type}
            </span>
          </div>
          <div className="text-right">
            <span className="text-gold uppercase tracking-[0.2em] block text-[10px]">
              Selected Floor
            </span>
            <span className="text-ivory">{floorLabel}</span>
          </div>
        </div>
      )}

      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="booking-fullName"
            className="block text-[10px] uppercase tracking-[0.22em] text-ivory/80 mb-1.5"
          >
            Full Name *
          </label>
          <input
            id="booking-fullName"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Elena Rostova"
            className="w-full rounded-sm border border-ivory/15 bg-charcoal px-3.5 py-2.5 text-sm text-ivory placeholder:text-stone/60 focus:border-gold focus:outline-none"
          />
          {errors.fullName && (
            <p className="mt-1 text-xs text-red-400">{errors.fullName}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-email"
            className="block text-[10px] uppercase tracking-[0.22em] text-ivory/80 mb-1.5"
          >
            Email Address *
          </label>
          <input
            id="booking-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="elena@example.com"
            className="w-full rounded-sm border border-ivory/15 bg-charcoal px-3.5 py-2.5 text-sm text-ivory placeholder:text-stone/60 focus:border-gold focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="booking-phone"
            className="block text-[10px] uppercase tracking-[0.22em] text-ivory/80 mb-1.5"
          >
            Phone Number *
          </label>
          <input
            id="booking-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+1 212 555 0148"
            className="w-full rounded-sm border border-ivory/15 bg-charcoal px-3.5 py-2.5 text-sm text-ivory placeholder:text-stone/60 focus:border-gold focus:outline-none"
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="booking-date"
            className="block text-[10px] uppercase tracking-[0.22em] text-ivory/80 mb-1.5"
          >
            Preferred Viewing Date *
          </label>
          <input
            id="booking-date"
            type="date"
            min={todayIso}
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full rounded-sm border border-ivory/15 bg-charcoal px-3.5 py-2.5 text-sm text-ivory focus:border-gold focus:outline-none"
          />
          {errors.preferredDate && (
            <p className="mt-1 text-xs text-red-400">{errors.preferredDate}</p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="booking-message"
          className="block text-[10px] uppercase tracking-[0.22em] text-ivory/80 mb-1.5"
        >
          Message *
        </label>
        <textarea
          id="booking-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full rounded-sm border border-ivory/15 bg-charcoal px-3.5 py-2.5 text-sm text-ivory placeholder:text-stone/60 focus:border-gold focus:outline-none resize-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-400">{errors.message}</p>
        )}
      </div>

      {submitError && (
        <div
          role="alert"
          className="rounded-sm border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300"
        >
          {submitError}
        </div>
      )}

      <div className="pt-2 flex items-center justify-end gap-3">
        <Button
          type="submit"
          size="md"
          variant="primary"
          disabled={isSubmitting}
          className="w-full sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Sending Request...
            </>
          ) : (
            "Submit Viewing Request"
          )}
        </Button>
      </div>
    </form>
  );
}
