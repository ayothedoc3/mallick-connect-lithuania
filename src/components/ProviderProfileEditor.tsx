import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BadgeCheck } from "lucide-react";
import { toast } from "sonner";
import { fetchOwnProfile, updateOwnProfile, type ProviderProfile } from "@/lib/providers";
import { defineCopy, useCopy } from "@/lib/i18n";

const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary-bright focus:ring-2 focus:ring-primary-bright/20";

const COPY = defineCopy({
  en: {
    saved: "Profile saved.",
    failed: "Could not save.",
    title: "Your provider profile",
    view: "View public profile",
    verified: "Verified by Mallick",
    getVerified:
      'Want the "Verified by Mallick" badge? Message us on WhatsApp and we\'ll check your work.',
    name: "Name customers see",
    about: "About you",
    aboutPlaceholder: "Your experience, what you specialise in, languages you speak…",
    saving: "Saving…",
    save: "Save profile",
  },
  lt: {
    saved: "Profilis išsaugotas.",
    failed: "Išsaugoti nepavyko.",
    title: "Jūsų paslaugų teikėjo profilis",
    view: "Žiūrėti viešą profilį",
    verified: "Patikrinta Mallick",
    getVerified:
      "Norite ženklelio „Patikrinta Mallick“? Parašykite mums per WhatsApp ir mes patikrinsime jūsų darbus.",
    name: "Klientams rodomas vardas",
    about: "Apie jus",
    aboutPlaceholder: "Jūsų patirtis, kuo specializuojatės, kokiomis kalbomis kalbate…",
    saving: "Išsaugoma…",
    save: "Išsaugoti profilį",
  },
});

/** Shown on My listings to people who offer a service. */
export function ProviderProfileEditor({ userId }: { userId: string }) {
  const q = useQuery({
    queryKey: ["own-provider", userId],
    queryFn: () => fetchOwnProfile(userId),
  });
  if (!q.data) return null;
  return <Editor profile={q.data} />;
}

function Editor({ profile }: { profile: ProviderProfile }) {
  const queryClient = useQueryClient();
  const t = useCopy(COPY);
  const [name, setName] = useState(profile.display_name);
  const [bio, setBio] = useState(profile.bio);

  const save = useMutation({
    mutationFn: () => updateOwnProfile(profile.user_id, name.trim(), bio.trim()),
    onSuccess: () => {
      toast.success(t.saved);
      queryClient.invalidateQueries({ queryKey: ["own-provider"] });
      queryClient.invalidateQueries({ queryKey: ["provider", profile.user_id] });
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : t.failed),
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    save.mutate();
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mt-8 grid gap-4 rounded-3xl border border-border bg-card p-5 shadow-soft"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-extrabold text-primary">{t.title}</h2>
        <Link
          to="/pros/$id"
          params={{ id: profile.user_id }}
          className="text-sm font-semibold text-primary-bright hover:underline"
        >
          {t.view}
        </Link>
      </div>
      {profile.verified ? (
        <p className="inline-flex items-center gap-1 text-sm font-semibold text-primary-bright">
          <BadgeCheck className="size-4" /> {t.verified}
        </p>
      ) : (
        <p className="text-sm text-muted-foreground">
          {t.getVerified}
        </p>
      )}
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-primary">{t.name}</span>
        <input
          required
          maxLength={80}
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputCls}
        />
      </label>
      <label className="block">
        <span className="mb-1.5 block text-sm font-semibold text-primary">{t.about}</span>
        <textarea
          rows={4}
          maxLength={1500}
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          className={inputCls}
          placeholder={t.aboutPlaceholder}
        />
      </label>
      <button
        type="submit"
        disabled={save.isPending}
        className="w-fit rounded-full bg-primary px-6 py-3 text-sm font-bold text-primary-foreground hover:bg-primary-bright disabled:opacity-60"
      >
        {save.isPending ? t.saving : t.save}
      </button>
    </form>
  );
}
