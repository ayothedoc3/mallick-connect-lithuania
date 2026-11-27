import { createFileRoute } from "@tanstack/react-router";
import { ContactLine, LegalPage } from "@/components/LegalPage";
import { resetCookieConsent } from "@/lib/consent";
import { pageHead, useLocale, type Locale } from "@/lib/i18n";

const SEO = {
  en: {
    title: "Cookie policy | Mallick Assist Service",
    description:
      "Which cookies and browser storage Mallick Assist Service uses, and how to change your choice.",
  },
  lt: {
    title: "Slapukų politika | Mallick Assist Service",
    description:
      "Kokius slapukus ir naršyklės saugyklą naudoja Mallick Assist Service ir kaip pakeisti savo pasirinkimą.",
  },
} satisfies Record<Locale, { title: string; description: string }>;

export const Route = createFileRoute("/cookies")({
  head: ({ match }) => {
    const locale = match.context.i18n.locale;
    return pageHead({ locale, path: "/cookies", ...SEO[locale] });
  },
  component: CookiesPage,
});

function CookiesPage() {
  return useLocale() === "lt" ? <CookiesLt /> : <CookiesEn />;
}

function CookiesEn() {
  return (
    <LegalPage title="Cookie policy">
      <p>
        Cookies and similar browser storage are small pieces of data a website saves on your device.
        Here is what this site uses.
      </p>

      <h2>Always on (needed for the site to work)</h2>
      <ul>
        <li>
          <strong>Sign-in session</strong> (browser storage starting with "sb-"): keeps you signed
          in. Removed when you sign out.
        </li>
        <li>
          <strong>Your cookie choice</strong> ("mallick-analytics-consent"): remembers whether you
          accepted analytics, so we don't ask again.
        </li>
        <li>
          <strong>Security cookies from Cloudflare</strong> (such as "__cf_bm"): help block bots and
          attacks. They last up to 30 minutes.
        </li>
        <li>
          <strong>Stripe</strong> sets its own cookies on its payment page to prevent fraud when you
          pay a deposit or fee.
        </li>
      </ul>

      <h2>Only if you accept</h2>
      <ul>
        <li>
          <strong>Google Analytics</strong> ("_ga" and "_ga_…"): counts visits and shows us which
          pages are useful. They last up to 2 years. IP addresses are anonymised.
        </li>
      </ul>

      <h2>Change your choice</h2>
      <p>You can change your mind at any time. Your choice is cleared and you'll be asked again.</p>
      <p>
        <button
          type="button"
          onClick={resetCookieConsent}
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary-bright"
        >
          Change cookie settings
        </button>
      </p>
      <p>
        You can also delete cookies in your browser settings. Questions? <ContactLine />.
      </p>
    </LegalPage>
  );
}

function CookiesLt() {
  return (
    <LegalPage title="Slapukų politika">
      <p>
        Slapukai ir panaši naršyklės saugykla yra nedideli duomenų fragmentai, kuriuos svetainė
        išsaugo jūsų įrenginyje. Štai ką naudoja ši svetainė.
      </p>

      <h2>Visada įjungti (būtini svetainės veikimui)</h2>
      <ul>
        <li>
          <strong>Prisijungimo sesija</strong> (naršyklės saugykla, prasidedanti „sb-“): leidžia
          likti prisijungus. Ištrinama atsijungus.
        </li>
        <li>
          <strong>Jūsų slapukų pasirinkimas</strong> („mallick-analytics-consent“): įsimena, ar
          sutikote su analitika, kad daugiau neklaustume.
        </li>
        <li>
          <strong>Cloudflare saugumo slapukai</strong> (pvz., „__cf_bm“): padeda blokuoti robotus ir
          atakas. Galioja iki 30 minučių.
        </li>
        <li>
          <strong>Stripe</strong> savo mokėjimo puslapyje naudoja savus slapukus, kad apsisaugotų nuo
          sukčiavimo, kai mokate užstatą ar mokestį.
        </li>
      </ul>

      <h2>Tik jei sutinkate</h2>
      <ul>
        <li>
          <strong>„Google Analytics“</strong> („_ga“ ir „_ga_…“): skaičiuoja apsilankymus ir parodo,
          kurie puslapiai naudingi. Galioja iki 2 metų. IP adresai anonimizuojami.
        </li>
      </ul>

      <h2>Pakeiskite savo pasirinkimą</h2>
      <p>Bet kada galite persigalvoti. Jūsų pasirinkimas bus ištrintas ir mes paklausime iš naujo.</p>
      <p>
        <button
          type="button"
          onClick={resetCookieConsent}
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary-bright"
        >
          Keisti slapukų nustatymus
        </button>
      </p>
      <p>
        Slapukus taip pat galite ištrinti naršyklės nustatymuose. Jei turite klausimų, <ContactLine />.
      </p>
    </LegalPage>
  );
}
