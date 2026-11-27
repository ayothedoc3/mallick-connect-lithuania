import { useState, type FormEvent } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { addDays, differenceInCalendarDays, format, parseISO, subDays } from "date-fns";
import type { DateRange } from "react-day-picker";
import { CalendarCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Calendar } from "@/components/ui/calendar";
import { fetchBookedRanges } from "@/lib/bookings";
import { formatPrice, type Listing } from "@/lib/listings";
import { payDeposit } from "@/lib/payments";
import { useSiteSettings } from "@/lib/settings";
import { dateLocale, defineCopy, useLocale } from "@/lib/i18n";

const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary-bright focus:ring-2 focus:ring-primary-bright/20";

const ymd = (d: Date) => format(d, "yyyy-MM-dd");

/** Lithuanian has three plural forms: 1 naktis, 2 naktys, 10 naktų. */
const ltPlural = new Intl.PluralRules("lt");
const lt = (n: number, one: string, few: string, other: string) => {
  const rule = ltPlural.select(n);
  return `${n} ${rule === "one" ? one : rule === "few" ? few : other}`;
};

const COPY = defineCopy({
  en: {
    startFailed: "Booking couldn't be started.",
    chooseRange: "Choose your check-in and check-out dates.",
    chooseDay: "Choose a date.",
    title: "Book online",
    nights: (n: number) => `${n} ${n === 1 ? "night" : "nights"}`,
    days: (n: number) => `${n} ${n === 1 ? "day" : "days"}`,
    to: "to",
    hintStay: "Tap your check-in date, then your check-out date. Greyed-out dates are taken.",
    hintHall: "Tap the date of your event. Greyed-out dates are taken.",
    guests: "Guests",
    name: "Full name",
    whatsapp: "WhatsApp number",
    email: "Email",
    note: "Anything we should know?",
    notePlaceholderStay: "Arrival time, questions…",
    notePlaceholderHall: "Type of event, setup time…",
    depositNow: "Deposit to pay now",
    balance: "Balance due on arrival",
    pay: (amount: string) => `Pay ${amount} deposit`,
    chooseDates: "Choose dates to book",
    secure: "Secure payment by Stripe. Your dates are held for 30 minutes while you pay.",
  },
  lt: {
    startFailed: "Rezervacijos pradėti nepavyko.",
    chooseRange: "Pasirinkite įsikėlimo ir išsikėlimo datas.",
    chooseDay: "Pasirinkite datą.",
    title: "Rezervuoti internetu",
    nights: (n: number) => lt(n, "naktis", "naktys", "naktų"),
    days: (n: number) => lt(n, "diena", "dienos", "dienų"),
    to: "iki",
    hintStay: "Pažymėkite įsikėlimo, tada išsikėlimo datą. Pilkos datos jau užimtos.",
    hintHall: "Pažymėkite renginio datą. Pilkos datos jau užimtos.",
    guests: "Svečių skaičius",
    name: "Vardas ir pavardė",
    whatsapp: "WhatsApp numeris",
    email: "El. paštas",
    note: "Ką turėtume žinoti?",
    notePlaceholderStay: "Atvykimo laikas, klausimai…",
    notePlaceholderHall: "Renginio pobūdis, pasiruošimo laikas…",
    depositNow: "Užstatas, mokamas dabar",
    balance: "Likutis, mokamas atvykus",
    pay: (amount: string) => `Sumokėti ${amount} užstatą`,
    chooseDates: "Pasirinkite datas",
    secure: "Saugus mokėjimas per Stripe. Kol mokate, jūsų datos rezervuojamos 30 minučių.",
  },
});

/** Pick dates, see the price, pay the deposit on Stripe. Stays book nights; halls book a day. */
export function BookingWidget({ listing }: { listing: Listing }) {
  const site = useSiteSettings();
  const locale = useLocale();
  const t = COPY[locale];
  const money = (n: number) => formatPrice(n, locale);
  const isStay = listing.kind === "stay";
  const [range, setRange] = useState<DateRange | undefined>();
  const [day, setDay] = useState<Date | undefined>();
  const [form, setForm] = useState({ guests: "1", name: "", whatsapp: "", email: "", note: "" });
  const set =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const booked = useQuery({
    queryKey: ["booked", listing.id],
    queryFn: () => fetchBookedRanges(listing.id),
  });
  // Occupied nights/days: start up to the day before end.
  const taken = (booked.data ?? []).map((b) => ({
    from: parseISO(b.start_date),
    to: subDays(parseISO(b.end_date), 1),
  }));

  const start = isStay ? range?.from : day;
  const end = isStay ? range?.to : day && addDays(day, 1);
  const units = start && end ? differenceInCalendarDays(end, start) : 0;
  const price = Number(listing.price_eur);
  const total = units * price;
  const deposit = Math.min(Number(listing.deposit_eur), total);

  const pay = useMutation({
    mutationFn: () =>
      payDeposit({
        listingId: listing.id,
        start: ymd(start!),
        end: ymd(end!),
        guests: Number(form.guests),
        name: form.name,
        whatsapp: form.whatsapp,
        email: form.email,
        note: form.note,
        locale,
      }),
    onError: (e) => toast.error(e instanceof Error ? e.message : t.startFailed),
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (units < 1) {
      toast.error(isStay ? t.chooseRange : t.chooseDay);
      return;
    }
    pay.mutate();
  }

  const today = new Date();
  const disabled = [{ before: today }, ...taken];

  return (
    <form
      onSubmit={onSubmit}
      className="mt-6 grid gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"
    >
      <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-primary">
        <CalendarCheck className="size-5" /> {t.title}
      </h2>
      <div className="overflow-x-auto rounded-2xl border border-border">
        {isStay ? (
          <Calendar
            mode="range"
            selected={range}
            onSelect={setRange}
            disabled={disabled}
            excludeDisabled
            min={1}
            numberOfMonths={1}
            locale={dateLocale(locale)}
            className="mx-auto"
          />
        ) : (
          <Calendar
            mode="single"
            selected={day}
            onSelect={setDay}
            disabled={disabled}
            locale={dateLocale(locale)}
            className="mx-auto"
          />
        )}
      </div>
      <p className="text-sm text-muted-foreground">
        {units > 0
          ? `${format(start!, "d MMM", { locale: dateLocale(locale) })} ${t.to} ${format(end!, "d MMM yyyy", { locale: dateLocale(locale) })}: ${isStay ? t.nights(units) : t.days(units)}`
          : isStay
            ? t.hintStay
            : t.hintHall}
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-primary">{t.guests} *</span>
          <input
            required
            type="number"
            min={1}
            max={listing.capacity ?? undefined}
            value={form.guests}
            onChange={set("guests")}
            className={inputCls}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-primary">{t.name} *</span>
          <input
            required
            maxLength={120}
            value={form.name}
            onChange={set("name")}
            className={inputCls}
            autoComplete="name"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-primary">{t.whatsapp} *</span>
          <input
            required
            maxLength={40}
            value={form.whatsapp}
            onChange={set("whatsapp")}
            className={inputCls}
            placeholder="+370…"
            inputMode="tel"
            autoComplete="tel"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-primary">{t.email} *</span>
          <input
            required
            type="email"
            maxLength={200}
            value={form.email}
            onChange={set("email")}
            className={inputCls}
            autoComplete="email"
          />
        </label>
      </div>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-primary">{t.note}</span>
        <textarea
          rows={2}
          maxLength={2000}
          value={form.note}
          onChange={set("note")}
          className={inputCls}
          placeholder={isStay ? t.notePlaceholderStay : t.notePlaceholderHall}
        />
      </label>

      {units > 0 && (
        <dl className="grid gap-1 rounded-2xl bg-secondary/70 p-4 text-sm">
          <div className="flex justify-between">
            <dt>
              {money(price)} × {units}
            </dt>
            <dd>{money(total)}</dd>
          </div>
          <div className="flex justify-between font-semibold text-primary">
            <dt>{t.depositNow}</dt>
            <dd>{money(deposit)}</dd>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <dt>{t.balance}</dt>
            <dd>{money(total - deposit)}</dd>
          </div>
        </dl>
      )}

      <p className="text-xs text-muted-foreground">{site.booking_terms}</p>

      <button
        type="submit"
        disabled={pay.isPending}
        className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-soft hover:bg-primary-bright disabled:opacity-60"
      >
        {pay.isPending && <Loader2 className="size-4 animate-spin" />}
        {units > 0 ? t.pay(money(deposit)) : t.chooseDates}
      </button>
      <p className="text-center text-xs text-muted-foreground">
        {t.secure}
      </p>
    </form>
  );
}
