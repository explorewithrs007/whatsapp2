import type { LucideIcon } from "lucide-react";
import { SectionCard } from "@/components/SectionCard";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  title: string;
  value: string;
  description?: string;
  icon: LucideIcon;
  tone?: "default" | "green" | "amber";
  onClick?: () => void;
};

export function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  tone = "default",
  onClick,
}: MetricCardProps) {
  return (
    <SectionCard
      className={cn(
        "h-full transition-colors",
        onClick && "cursor-pointer hover:border-whatsapp/30 hover:bg-whatsapp-light/40",
      )}
      onClick={onClick}
      onKeyDown={(event) => {
        if (onClick && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onClick();
        }
      }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="flex min-h-20 items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-2 text-2xl font-semibold leading-none tracking-normal text-foreground">{value}</p>
          {description ? <p className="mt-2 text-sm text-muted-foreground">{description}</p> : null}
        </div>
        <div
          className={cn(
            "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border",
            tone === "green" && "border-whatsapp/20 bg-whatsapp-light text-whatsapp-dark",
            tone === "amber" && "border-warning/20 bg-amber-50 text-warning",
            tone === "default" && "border-border bg-slate-50 text-muted-foreground",
          )}
        >
          <Icon className="h-4 w-4" />
        </div>
      </div>
    </SectionCard>
  );
}
