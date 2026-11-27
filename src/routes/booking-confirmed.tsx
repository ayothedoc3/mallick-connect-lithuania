import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { defineCopy, useCopy } from "@/lib/i18n";

export const Route = createFileRoute("/booking-confirmed")({
  head: ({ match }) => ({
    meta: [
      { title: `${COPY[match.context.i18n.locale].seoTitle} | Mallick Assist Service` },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: BookingConfirmed,
});

// Stripe sends customers here after paying the deposit.
const COPY = defineCopy({
  en: {
    seoTitle: "Booking confirmed",
    title: "Deposit paid, you're booked",
    text: "We've emailed your confirmation. We'll message you on WhatsApp with the address and check-in details before your date.",
    message: "Message us",
    home: "Back to home",
  },
  lt: {
    seoTitle: "Rezervacija patvirtinta",
    title: "Užstatas sumokėtas, rezervacija patvirtinta",
    text: "Patvirtinimą išsiuntėme el. paštu. Prieš jūsų datą per WhatsApp atsiųsime adresą ir įsikėlimo informaciją.",
    message: "Parašyti mums",
    home: "Grįžti į pradžią",
  },
});

function BookingConfirmed() {
  const t = useCopy(COPY);
  return (
    <section className="mx-auto max-w-lg px-4 py-20 text-center">
      <CheckCircle2 className="mx-auto size-14 text-whatsapp" />
      <h1 className="mt-4 font-display text-3xl font-extrabold text-primary">
        {t.title}
      </h1>
      <p className="mt-3 text-muted-foreground">{t.text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <WhatsAppButton
          label={t.message}
          message="Hello Mallick Assist Service, I just paid a booking deposit."
        />
        <Link
          to="/"
          className="inline-flex items-center rounded-full border border-input px-5 py-3 text-sm font-semibold"
        >
          {t.home}
        </Link>
      </div>
    </section>
  );
}
