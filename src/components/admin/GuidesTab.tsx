import { useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { format, parseISO } from "date-fns";
import { toast } from "sonner";
import { GuideBody } from "@/components/GuideBody";
import {
  deleteGuide,
  fetchAllGuides,
  GUIDE_CTAS,
  guideCoverUrl,
  saveGuide,
  setGuideCover,
  slugify,
  type Guide,
  type GuideCta,
  type GuideInput,
} from "@/lib/guides";
import { cn } from "@/lib/utils";
import { localizePath } from "@/lib/i18n";

const inputCls =
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition focus:border-primary-bright focus:ring-2 focus:ring-primary-bright/20";

const today = () => format(new Date(), "yyyy-MM-dd");

const EMPTY: GuideInput = {
  lang: "en",
  slug: "",
  title: "",
  summary: "",
  body: "",
  cta: "contact",
  status: "draft",
  last_checked: today(),
};

const errorText = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong.");

export function GuidesTab() {
  const [editing, setEditing] = useState<Guide | "new" | null>(null);
  const guides = useQuery({ queryKey: ["admin", "guides"], queryFn: fetchAllGuides });

  if (editing) {
    return (
      <GuideEditor
        guide={editing === "new" ? null : editing}
        onDone={() => setEditing(null)}
        onSaved={(g) => setEditing(g)}
      />
    );
  }
  if (guides.isLoading) return <p className="text-sm text-muted-foreground">Loading guides…</p>;
  if (guides.error) return <p className="text-sm text-destructive">{errorText(guides.error)}</p>;

  const all = guides.data ?? [];
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Articles shown at{" "}
          <a href="/guides" className="font-semibold underline">
            /guides
          </a>
          . Drafts are only visible here.
        </p>
        <button
          onClick={() => setEditing("new")}
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-primary-bright"
        >
          New guide
        </button>
      </div>
      <div className="mt-6 grid gap-3">
        {all.length === 0 && (
          <p className="rounded-3xl bg-secondary/70 p-10 text-center text-sm text-muted-foreground">
            No guides yet.
          </p>
        )}
        {all.map((g) => (
          <button
            key={g.id}
            onClick={() => setEditing(g)}
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 text-left shadow-soft hover:border-primary"
          >
            <span>
              <span className="block font-display font-extrabold text-primary">{g.title}</span>
              <span className="text-xs text-muted-foreground">
                {localizePath(`/guides/${g.slug}`, g.lang)} · {g.lang === "lt" ? "Lithuanian" : "English"} · updated {format(parseISO(g.updated_at), "d MMM yyyy")}
              </span>
            </span>
            <StatusBadge status={g.status} />
          </button>
        ))}
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: Guide["status"] }) {
  return (
    <span
      className={cn(
        "rounded-full px-3 py-1 text-xs font-bold",
        status === "published" ? "bg-whatsapp/20 text-primary" : "bg-secondary text-primary",
      )}
    >
      {status === "published" ? "Published" : "Draft"}
    </span>
  );
}

function GuideEditor({
  guide,
  onDone,
  onSaved,
}: {
  guide: Guide | null;
  onDone: () => void;
  onSaved: (g: Guide) => void;
}) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<GuideInput>(
    guide
      ? {
          lang: guide.lang,
          slug: guide.slug,
          title: guide.title,
          summary: guide.summary,
          body: guide.body,
          cta: guide.cta,
          status: guide.status,
          last_checked: guide.last_checked,
        }
      : EMPTY,
  );
  // New guides follow the title until the address is edited by hand.
  const [slugTouched, setSlugTouched] = useState(Boolean(guide));
  const [preview, setPreview] = useState(false);

  const refresh = (g: Guide) => {
    queryClient.invalidateQueries({ queryKey: ["admin", "guides"] });
    onSaved(g);
  };

  const save = useMutation({
    mutationFn: (status: Guide["status"]) => saveGuide(guide?.id ?? null, { ...form, status }),
    onSuccess: (g) => {
      toast.success(g.status === "published" ? "Guide published." : "Draft saved.");
      setForm((f) => ({ ...f, status: g.status }));
      refresh(g);
    },
    onError: (e) => toast.error(errorText(e)),
  });

  const cover = useMutation({
    mutationFn: (file: File) => setGuideCover(guide as Guide, file),
    onSuccess: (g) => {
      toast.success("Cover photo updated.");
      refresh(g);
    },
    onError: (e) => toast.error(errorText(e)),
  });

  const remove = useMutation({
    mutationFn: () => deleteGuide(guide as Guide),
    onSuccess: () => {
      toast.success("Guide deleted.");
      queryClient.invalidateQueries({ queryKey: ["admin", "guides"] });
      onDone();
    },
    onError: (e) => toast.error(errorText(e)),
  });

  const set =
    <K extends keyof GuideInput>(key: K) =>
    (e: { target: { value: string } }) =>
      setForm((f) => ({ ...f, [key]: e.target.value as GuideInput[K] }));

  return (
    <form onSubmit={(e: FormEvent) => e.preventDefault()} className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onDone}
          className="text-sm font-semibold text-primary-bright hover:underline"
        >
          ← All guides
        </button>
        {guide && <StatusBadge status={guide.status} />}
      </div>

      <Field label="Title">
        <input
          required
          minLength={5}
          maxLength={120}
          value={form.title}
          onChange={(e) => {
            const title = e.target.value;
            setForm((f) => ({ ...f, title, slug: slugTouched ? f.slug : slugify(title) }));
          }}
          className={inputCls}
        />
      </Field>

      <Field
        label="Web address"
        hint={`mallickassistservice.com${localizePath(`/guides/${form.slug || "…"}`, form.lang)}. Changing it after publishing breaks old links.`}
      >
        <input
          required
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          maxLength={80}
          value={form.slug}
          onChange={(e) => {
            setSlugTouched(true);
            setForm((f) => ({ ...f, slug: slugify(e.target.value) }));
          }}
          className={inputCls}
        />
      </Field>

      <Field label="Summary" hint="One or two sentences. Shown on the guides page and in Google.">
        <textarea
          required
          minLength={20}
          maxLength={300}
          rows={2}
          value={form.summary}
          onChange={set("summary")}
          className={inputCls}
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-3">
        <Field
          label="Language"
          hint="A Lithuanian version uses the same web address with /lt in front."
        >
          <select value={form.lang} onChange={set("lang")} className={inputCls}>
            <option value="en">English</option>
            <option value="lt">Lithuanian</option>
          </select>
        </Field>
        <Field label="Button at the end points to">
          <select value={form.cta} onChange={set("cta")} className={inputCls}>
            {(Object.keys(GUIDE_CTAS) as GuideCta[]).map((k) => (
              <option key={k} value={k}>
                {GUIDE_CTAS[k].label.en}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Facts last checked on" hint="Update this whenever you re-check the guide.">
          <input
            type="date"
            required
            value={form.last_checked}
            onChange={set("last_checked")}
            className={inputCls}
          />
        </Field>
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wide text-primary">Text</span>
          <div className="flex gap-1 rounded-full bg-secondary p-1 text-xs font-semibold">
            {[false, true].map((p) => (
              <button
                key={String(p)}
                type="button"
                onClick={() => setPreview(p)}
                className={cn(
                  "rounded-full px-3 py-1",
                  preview === p ? "bg-primary text-primary-foreground" : "text-primary",
                )}
              >
                {p ? "Preview" : "Write"}
              </button>
            ))}
          </div>
        </div>
        {preview ? (
          <div className="min-h-64 rounded-xl border border-input bg-background px-5 py-2">
            <GuideBody body={form.body || "_Nothing written yet._"} />
          </div>
        ) : (
          <textarea
            required
            minLength={50}
            maxLength={50000}
            rows={20}
            value={form.body}
            onChange={set("body")}
            className={cn(inputCls, "font-mono leading-relaxed")}
          />
        )}
        <p className="mt-1 text-xs text-muted-foreground">
          ## Heading · ### Smaller heading · **bold** · - bullet · 1. numbered · [link
          text](https://…)
        </p>
      </div>

      <Field
        label="Cover photo"
        hint={
          guide ? "JPG, PNG or WebP, up to 5 MB. Wide photos work best." : "Save the guide first."
        }
      >
        <div className="flex flex-wrap items-center gap-4">
          {guide?.cover_path && (
            <img
              src={guideCoverUrl(guide.cover_path)}
              alt=""
              className="h-20 w-36 rounded-xl object-cover"
            />
          )}
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            disabled={!guide || cover.isPending}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) cover.mutate(file);
              e.target.value = "";
            }}
            className="text-sm"
          />
        </div>
      </Field>

      <div className="flex flex-wrap gap-3 border-t border-border pt-5">
        <SubmitButton onClick={() => save.mutate("published")} disabled={save.isPending} primary>
          {guide?.status === "published" ? "Save changes" : "Publish"}
        </SubmitButton>
        <SubmitButton onClick={() => save.mutate("draft")} disabled={save.isPending}>
          {guide?.status === "published" ? "Unpublish (back to draft)" : "Save draft"}
        </SubmitButton>
        {guide?.status === "published" && (
          <a
            href={localizePath(`/guides/${guide.slug}`, guide.lang)}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-input px-5 py-2.5 text-sm font-semibold hover:border-primary-bright"
          >
            View on site
          </a>
        )}
        {guide && (
          <button
            type="button"
            disabled={remove.isPending}
            onClick={() => {
              if (window.confirm(`Delete "${guide.title}"? This can't be undone.`)) remove.mutate();
            }}
            className="ml-auto rounded-full border border-destructive/40 px-5 py-2.5 text-sm font-semibold text-destructive hover:bg-destructive/10"
          >
            Delete
          </button>
        )}
      </div>
    </form>
  );
}

function SubmitButton({
  onClick,
  disabled,
  primary,
  children,
}: {
  onClick: () => void;
  disabled: boolean;
  primary?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={(e) => {
        if (e.currentTarget.form?.reportValidity()) onClick();
      }}
      className={cn(
        "rounded-full px-5 py-2.5 text-sm font-bold disabled:opacity-60",
        primary
          ? "bg-primary text-primary-foreground hover:bg-primary-bright"
          : "border border-input hover:border-primary-bright",
      )}
    >
      {children}
    </button>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-primary">
        {label}
      </span>
      {children}
      {hint && <span className="mt-1 block text-xs text-muted-foreground">{hint}</span>}
    </label>
  );
}
