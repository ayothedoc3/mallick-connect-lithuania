import { MessageCircle } from "lucide-react";
import { useWaLink } from "@/lib/settings";
import { cn } from "@/lib/utils";
import { useCopy } from "@/lib/i18n";
import { COMMON } from "@/i18n/common";

interface Props {
  message?: string;
  className?: string;
  label?: string;
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export function WhatsAppButton({
  message = "Hello Mallick Assist Service, I'd like to ask about your services.",
  className,
  label,
  variant = "solid",
  size = "md",
}: Props) {
  const waLink = useWaLink();
  const t = useCopy(COMMON).whatsapp;
  const sizes = {
    sm: "px-3 py-2 text-sm gap-1.5",
    md: "px-5 py-3 text-sm gap-2",
    lg: "px-6 py-3.5 text-base gap-2",
  };
  const variants = {
    solid: "bg-whatsapp text-whatsapp-foreground hover:brightness-110 shadow-soft",
    outline:
      "border-2 border-whatsapp text-whatsapp bg-transparent hover:bg-whatsapp hover:text-whatsapp-foreground",
    ghost: "text-whatsapp hover:bg-whatsapp/10",
  };
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold transition-all",
        sizes[size],
        variants[variant],
        className,
      )}
    >
      <MessageCircle className="size-4" strokeWidth={2.5} />
      {label ?? t.chat}
    </a>
  );
}

export function FloatingWhatsApp() {
  const waLink = useWaLink();
  const t = useCopy(COMMON).whatsapp;
  return (
    <a
      href={waLink("Hello Mallick Assist Service!")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.chat}
      className="fixed bottom-4 right-4 z-50 grid size-12 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-card xl:hidden"
    >
      <MessageCircle className="size-6" strokeWidth={2.5} />
    </a>
  );
}
