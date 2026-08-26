import type { ReactNode } from "react";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function StatCard({
  icon,
  label,
  value,
  delta,
  trend = "up",
  accent = "brand",
  spark,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  delta?: string;
  trend?: "up" | "down";
  accent?: "brand" | "pink" | "orange" | "teal" | "info" | "success" | "warning";
  spark?: ReactNode;
}) {
  const accentBg: Record<string, string> = {
    brand: "bg-brand/10 text-brand",
    pink: "bg-pink/15 text-pink",
    orange: "bg-orange/15 text-orange",
    teal: "bg-teal/15 text-teal",
    info: "bg-info/15 text-info",
    success: "bg-success/15 text-success",
    warning: "bg-warning/20 text-warning-foreground",
  };
  return (
    <div className="group relative flex flex-col gap-3 overflow-hidden rounded-2xl border border-border/60 bg-card p-5 shadow-card transition hover:shadow-elevated">
      <div className="flex items-center justify-between">
        <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", accentBg[accent])}>
          {icon}
        </div>
        <span className="text-xs font-medium text-muted-foreground">{label}</span>
      </div>
      <div className="font-display text-3xl font-bold tracking-tight">{value}</div>
      {delta && (
        <div className="flex items-center gap-1.5 text-xs">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold",
              trend === "up" ? "bg-success/15 text-success" : "bg-destructive/15 text-destructive",
            )}
          >
            {trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            {delta}
          </span>
          <span className="text-muted-foreground">vs last week</span>
        </div>
      )}
      {spark && <div className="pointer-events-none -mx-1 mt-1">{spark}</div>}
    </div>
  );
}

export function Sparkline({
  data,
  color = "var(--brand)",
  height = 44,
}: {
  data: number[];
  color?: string;
  height?: number;
}) {
  const w = 160;
  const h = height;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const step = w / (data.length - 1);
  const points = data.map((v, i) => `${i * step},${h - ((v - min) / range) * (h - 6) - 3}`);
  const d = `M ${points.join(" L ")}`;
  const area = `${d} L ${w},${h} L 0,${h} Z`;
  const id = `spark-${Math.random().toString(36).slice(2, 8)}`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-11 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SectionCard({
  title,
  action,
  children,
  className,
}: {
  title?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-2xl border border-border/60 bg-card p-5 shadow-card", className)}>
      {(title || action) && (
        <header className="mb-4 flex items-center justify-between gap-3">
          {typeof title === "string" ? (
            <h2 className="font-display text-lg font-semibold">{title}</h2>
          ) : (
            title
          )}
          {action}
        </header>
      )}
      {children}
    </section>
  );
}

export function PlatformIcon({ platform, className }: { platform: string; className?: string }) {
  const map: Record<string, { bg: string; label: string }> = {
    instagram: { bg: "bg-gradient-to-tr from-orange via-pink to-brand-2", label: "IG" },
    tiktok: { bg: "bg-foreground", label: "TT" },
    facebook: { bg: "bg-info", label: "FB" },
    linkedin: { bg: "bg-info", label: "in" },
    youtube: { bg: "bg-destructive", label: "YT" },
    pinterest: { bg: "bg-destructive", label: "P" },
    x: { bg: "bg-foreground", label: "𝕏" },
  };
  const p = map[platform.toLowerCase()] ?? { bg: "bg-muted", label: "?" };
  return (
    <span
      className={cn(
        "inline-flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white",
        p.bg,
        className,
      )}
    >
      {p.label}
    </span>
  );
}
