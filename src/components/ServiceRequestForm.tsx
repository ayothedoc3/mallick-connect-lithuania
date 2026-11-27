import { useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { toast } from "sonner";
import { SERVICES } from "@/lib/site";
import { useSiteSettings, useWaLink } from "@/lib/settings";
import { submitServiceRequest } from "@/lib/requests";
import { defineCopy, useCopy } from "@/lib/i18n";
import { SERVICE_COPY } from "@/i18n/common";

interface Props {
  defaultService?: string;
  title?: string;
}

const COPY = defineCopy({
  en: {
    title: "Request a service",
    intro: "We'll open WhatsApp with your details filled in, so we can reply straight away.",
    saveFailed: "Your request could not be saved. Please also message us on WhatsApp.",
    thanks: "Thanks! Opening WhatsApp…",
    didntOpen: "If your chat didn't open, message us directly at",
    name: "Full name",
    namePlaceholder: "Your name",
    whatsapp: "WhatsApp number",
    service: "Service",
    selectService: "Select a service…",
    message: "Message",
    messagePlaceholder: "What do you need, where and when? A budget helps too.",
    send: "Send on WhatsApp",
  },
  lt: {
    title: "Užsakyti paslaugą",
    intro: "Atidarysime WhatsApp su jau įrašytais jūsų duomenimis, kad galėtume iškart atsakyti.",
    saveFailed: "Jūsų užklausos nepavyko išsaugoti. Parašykite mums ir per WhatsApp.",
    thanks: "Ačiū! Atidaromas WhatsApp…",
    didntOpen: "Jei pokalbis neatsidarė, parašykite mums tiesiogiai numeriu",
    name: "Vardas ir pavardė",
    namePlaceholder: "Jūsų vardas",
    whatsapp: "WhatsApp numeris",
    service: "Paslauga",
    selectService: "Pasirinkite paslaugą…",
    message: "Žinutė",
    messagePlaceholder: "Ko jums reikia, kur ir kada? Biudžetas irgi padeda.",
    send: "Siųsti per WhatsApp",
  },
});

/** The request is saved and sent to staff in English; only the form is translated. */
export function ServiceRequestForm({ defaultService = "", title }: Props) {
  const site = useSiteSettings();
  const t = useCopy(COPY);
  const serviceNames = useCopy(SERVICE_COPY);
  const waLink = useWaLink();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    whatsapp: "",
    service: defaultService,
    message: "",
  });

  const update =
    (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const msg = [
      `*New Service Request: Mallick Assist*`,
      ``,
      `*Name:* ${form.name}`,
      `*WhatsApp:* ${form.whatsapp}`,
      `*Service:* ${form.service}`,
      ``,
      `*Message:*`,
      form.message,
    ].join("\n");
    // Open WhatsApp first: browsers only allow pop-ups directly inside the click.
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
    setSubmitted(true);
    submitServiceRequest(form).catch((err) => {
      console.error(err);
      toast.error(t.saveFailed);
    });
  }

  const inputCls =
    "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary-bright focus:ring-2 focus:ring-primary-bright/20";

  return (
    <div className="rounded-3xl bg-card p-6 sm:p-8 shadow-card border border-border">
      <h3 className="font-display text-2xl font-extrabold text-primary">{title ?? t.title}</h3>
      <p className="mt-1.5 text-sm text-muted-foreground">{t.intro}</p>

      {submitted ? (
        <div className="mt-6 rounded-2xl bg-secondary p-5 text-sm">
          <p className="font-semibold text-primary">{t.thanks}</p>
          <p className="mt-1 text-muted-foreground">
            {t.didntOpen} <strong>{site.phone_display}</strong>.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field label={t.name} required>
            <input
              required
              value={form.name}
              onChange={update("name")}
              className={inputCls}
              placeholder={t.namePlaceholder}
            />
          </Field>
          <Field label={t.whatsapp} required>
            <input
              required
              value={form.whatsapp}
              onChange={update("whatsapp")}
              className={inputCls}
              placeholder="+370…"
            />
          </Field>
          <Field label={t.service} required className="sm:col-span-2">
            <select required value={form.service} onChange={update("service")} className={inputCls}>
              <option value="">{t.selectService}</option>
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.title}>
                  {serviceNames[s.slug].title}
                </option>
              ))}
            </select>
          </Field>
          <Field label={t.message} className="sm:col-span-2">
            <textarea
              rows={4}
              value={form.message}
              onChange={update("message")}
              className={inputCls}
              placeholder={t.messagePlaceholder}
            />
          </Field>
          <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3">
            <button
              type="submit"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground hover:bg-primary-bright transition shadow-soft"
            >
              <Send className="size-4" /> {t.send}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

function Field({
  label,
  children,
  required,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  required?: boolean;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-semibold text-primary">
        {label} {required && <span className="text-destructive">*</span>}
      </span>
      {children}
    </label>
  );
}
