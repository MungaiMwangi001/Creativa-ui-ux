import { createFileRoute, Link } from "@tanstack/react-router";
import {
  CalendarClock,
  FileEdit,
  Heart,
  DollarSign,
  Sparkles,
  TrendingUp,
  Flame,
  Plus,
  ArrowRight,
  Clock,
  Instagram,
  Music2,
  Linkedin,
  Camera,
  Upload,
  Zap,
  ChevronRight,
  LayoutDashboard,
  CheckCircle2,
  TrendingDown,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatCard, Sparkline, SectionCard } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  return (
    <AppShell
      icon={<LayoutDashboard className="h-5 w-5 text-primary" />}
      title="Dashboard Overview"
      subtitle="Track your content performance and daily AI workflows."
      actions={
        <div className="flex items-center gap-2">
          <Button asChild size="sm" variant="outline" className="hidden sm:inline-flex shadow-xs">
            <Link to="/calendar">View Schedule</Link>
          </Button>
          <Button asChild size="sm" className="bg-primary text-primary-foreground shadow-xs hover:opacity-90">
            <Link to="/sparkly-ai">
              <Sparkles className="mr-1.5 h-4 w-4" /> AI Studio
            </Link>
          </Button>
        </div>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* Main Content Area */}
        <div className="min-w-0 space-y-6">
          
          {/* Welcome & Quick Action Hero Banner */}
          <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-r from-primary/10 via-background to-background p-6 shadow-xs">
            <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1 text-xs font-semibold text-primary backdrop-blur-xs">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>AI Copilot Active</span>
                </div>
                <h1 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  Good morning, Tiana! 👋
                </h1>
                <p className="text-xs text-muted-foreground sm:text-sm">
                  You have <span className="font-semibold text-foreground">18 posts scheduled</span> today. Your TikTok engagement is trending up.
                </p>
              </div>
              <Button asChild className="self-start sm:self-center shadow-md bg-primary text-primary-foreground hover:opacity-90">
                <Link to="/create-post">
                  <Plus className="mr-1.5 h-4 w-4" /> Create New Post
                </Link>
              </Button>
            </div>
            {/* Soft Ambient Background Decoration */}
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
          </div>

          {/* Highlights Ribbon */}
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                icon: TrendingUp,
                badgeBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                label: "Instagram Engagement",
                value: "+18.5% this week",
                to: "/analytics" as const,
              },
              {
                icon: Flame,
                badgeBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
                label: "TikTok Performance",
                value: "Trending 🔥",
                to: "/analytics" as const,
              },
              {
                icon: Sparkles,
                badgeBg: "bg-primary/10 text-primary",
                label: "SparklyAI Suggestions",
                value: "5 new ideas ready",
                to: "/sparkly-ai" as const,
              },
            ].map((h) => (
              <Link
                key={h.label}
                to={h.to}
                className="group flex items-center gap-3.5 rounded-2xl border bg-card p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${h.badgeBg}`}>
                  <h.icon className="h-5.5 w-5.5 transition-transform duration-200 group-hover:scale-110" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-medium text-muted-foreground">{h.label}</div>
                  <div className="truncate font-semibold text-foreground text-sm">{h.value}</div>
                </div>
                <ChevronRight className="h-4 w-4 text-muted-foreground/40 transition-transform group-hover:translate-x-0.5 group-hover:text-foreground" />
              </Link>
            ))}
          </div>

          {/* KPI Stat Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={<CalendarClock className="h-4 w-4 text-amber-500" />}
              label="Scheduled Today"
              value="18 Posts"
              delta="+12%"
              accent="orange"
              spark={<Sparkline data={[10, 12, 9, 14, 13, 16, 18]} color="oklch(0.75 0.18 55)" />}
            />
            <StatCard
              icon={<FileEdit className="h-4 w-4 text-blue-500" />}
              label="Drafts in Progress"
              value="7"
              delta="-3%"
              trend="down"
              accent="info"
              spark={<Sparkline data={[9, 8, 10, 7, 8, 6, 7]} color="oklch(0.7 0.15 235)" />}
            />
            <StatCard
              icon={<Heart className="h-4 w-4 text-rose-500" />}
              label="Total Engagement"
              value="28.4K"
              delta="+18%"
              accent="pink"
              spark={<Sparkline data={[12, 15, 14, 20, 22, 25, 28]} color="oklch(0.72 0.2 350)" />}
            />
            <StatCard
              icon={<DollarSign className="h-4 w-4 text-primary" />}
              label="Est. Revenue"
              value="$82,000"
              delta="+24%"
              accent="brand"
              spark={<Sparkline data={[40, 45, 50, 55, 65, 72, 82]} color="var(--primary)" />}
            />
          </div>

          {/* Content Calendar */}
          <SectionCard
            title="Weekly Content Schedule"
            action={
              <div className="flex items-center gap-2">
                <Button asChild variant="ghost" size="sm" className="h-8 text-xs">
                  <Link to="/calendar">Open Full Calendar</Link>
                </Button>
              </div>
            }
          >
            <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
              {["Mon 13", "Tue 14", "Wed 15", "Thu 16", "Fri 17", "Sat 18", "Sun 19"].map((d, i) => (
                <div
                  key={d}
                  className={`rounded-xl p-2 transition-colors ${
                    i === 2 ? "bg-primary/10 font-bold text-primary" : "text-muted-foreground hover:bg-muted/50"
                  }`}
                >
                  <span className="text-[10px] uppercase tracking-wider">{d.split(" ")[0]}</span>
                  <div
                    className={`mt-1 mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                      i === 2 ? "bg-primary text-primary-foreground shadow-xs" : "text-foreground"
                    }`}
                  >
                    {d.split(" ")[1]}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-7 gap-2">
              {[
                { t: "10:00 AM", title: "Skincare Tips", tag: "Instagram", bg: "bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/20", col: 0 },
                { t: "12:30 PM", title: "New Reel", tag: "TikTok", bg: "bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-500/20", col: 1 },
                { t: "02:00 PM", title: "Product Drop", tag: "Campaign", bg: "bg-primary/10 text-primary border-primary/20", col: 2 },
                { t: "03:30 PM", title: "OOTD Showcase", tag: "Stories", bg: "bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/20", col: 3 },
                { t: "04:00 PM", title: "Behind Scenes", tag: "YouTube", bg: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/20", col: 4 },
              ].map((p) => (
                <Link
                  key={p.title}
                  to="/calendar"
                  className={`col-span-1 rounded-xl border p-2.5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-xs ${p.bg}`}
                  style={{ gridColumnStart: p.col + 1 }}
                >
                  <div className="text-[10px] font-semibold opacity-80">{p.t}</div>
                  <div className="mt-1 text-xs font-bold leading-tight line-clamp-2">{p.title}</div>
                  <Badge variant="outline" className="mt-3 text-[9px] px-1 py-0 border-current opacity-75">
                    {p.tag}
                  </Badge>
                </Link>
              ))}
            </div>
          </SectionCard>

          {/* Analytics Overview */}
          <SectionCard
            title="Performance Metrics"
            action={
              <select className="rounded-lg border bg-card px-2.5 py-1 text-xs font-medium text-foreground shadow-xs">
                <option>This Week</option>
                <option>This Month</option>
              </select>
            }
          >
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 border-b pb-4">
              {[
                { label: "Reach", value: "124.8K", delta: "+21%" },
                { label: "Impressions", value: "312.6K", delta: "+18%" },
                { label: "Profile Views", value: "12.6K", delta: "+24%" },
                { label: "Avg CTR", value: "4.8%", delta: "+7%" },
              ].map((k) => (
                <div key={k.label} className="space-y-0.5">
                  <div className="text-xs text-muted-foreground">{k.label}</div>
                  <div className="font-display text-xl font-bold tracking-tight">{k.value}</div>
                  <div className="inline-flex items-center text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    ↑ {k.delta}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 h-60 rounded-xl bg-muted/20 p-4 border border-border/40">
              <MultilineChart />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium">
              {[
                { c: "bg-primary", l: "Reach" },
                { c: "bg-amber-500", l: "Impressions" },
                { c: "bg-rose-500", l: "Profile Views" },
                { c: "bg-emerald-500", l: "CTR" },
              ].map((x) => (
                <span key={x.l} className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <span className={`h-2.5 w-2.5 rounded-full ${x.c}`} /> {x.l}
                </span>
              ))}
            </div>
          </SectionCard>

          {/* Bottom Row Grids */}
          <div className="grid gap-4 lg:grid-cols-3">
            <SectionCard title="Competitor Radar">
              <div className="flex h-44 items-center justify-center rounded-xl border bg-muted/20 text-xs text-muted-foreground">
                Radar chart placeholder
              </div>
              <div className="mt-3 flex items-center justify-around text-xs font-medium">
                {["Your Brand", "Competitor A", "Competitor B"].map((c, i) => (
                  <div key={c} className="flex items-center gap-1.5">
                    <span className={`h-2 w-2 rounded-full ${["bg-primary", "bg-amber-500", "bg-blue-500"][i]}`} />
                    <span>{c}</span>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard title="Team Updates" action={<button className="text-xs font-semibold text-primary hover:underline">View all</button>}>
              <ul className="space-y-3">
                {[
                  { n: "Jane Cooper", a: "Approved 'Skincare Tips'", t: "2m ago", status: "text-emerald-500" },
                  { n: "Brian Kim", a: "Created 'Summer Sale'", t: "15m ago", status: "text-blue-500" },
                  { n: "SparklyAI", a: "Generated 5 post ideas", t: "32m ago", status: "text-primary" },
                  { n: "John Doe", a: "Scheduled TikTok video", t: "1h ago", status: "text-amber-500" },
                ].map((it) => (
                  <li key={it.n} className="flex items-center gap-3 text-xs">
                    <Avatar className="h-7 w-7 border">
                      <AvatarImage src={`https://i.pravatar.cc/60?u=${it.n}`} />
                      <AvatarFallback>{it.n[0]}</AvatarFallback>
                    </Avatar>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-foreground truncate">{it.n}</div>
                      <div className="truncate text-muted-foreground">{it.a}</div>
                    </div>
                    <span className="text-[10px] text-muted-foreground shrink-0">{it.t}</span>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard title="Audience Sentiment">
              <div className="flex items-center gap-4">
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <div className="text-center">
                    <div className="text-2xl">😊</div>
                    <div className="text-sm font-bold text-foreground">63%</div>
                    <div className="text-[9px] text-emerald-600 font-semibold">Positive</div>
                  </div>
                </div>
                <ul className="flex-1 space-y-1.5 text-xs">
                  {[
                    ["Positive", "63%", "bg-emerald-500"],
                    ["Excited", "22%", "bg-amber-500"],
                    ["Neutral", "9%", "bg-blue-500"],
                    ["Negative", "3%", "bg-rose-500"],
                  ].map(([l, v, c]) => (
                    <li key={l} className="flex items-center justify-between">
                      <span className="flex items-center gap-1.5 text-muted-foreground">
                        <span className={`h-2 w-2 rounded-full ${c}`} /> {l}
                      </span>
                      <span className="font-semibold text-foreground">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionCard>
          </div>
        </div>

        {/* Right Sidebar Rail */}
        <aside className="space-y-4">
          <SectionCard className="border-primary/20 bg-primary/5">
            <div className="mb-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="font-display font-semibold text-foreground">AI Smart Advice</span>
              </div>
              <Badge className="bg-primary text-primary-foreground text-[10px] px-1.5 py-0">Peak</Badge>
            </div>
            <div className="text-xs text-muted-foreground">Optimal Posting Window Today</div>
            <div className="mt-1 font-display text-2xl font-bold text-foreground">6:30 PM – 7:15 PM</div>
            <p className="mt-2 text-xs text-muted-foreground">
              Posting during this window boosts engagement by up to 34%.
            </p>
            <Button asChild variant="outline" size="sm" className="mt-3 w-full bg-card shadow-xs text-xs">
              <Link to="/analytics">
                View Optimal Schedule <ArrowRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </SectionCard>

          <SectionCard title="AI Content Prompt Ideas" action={<span className="text-xs text-muted-foreground">5 new</span>}>
            <ul className="space-y-2 text-xs">
              {[
                { icon: Instagram, text: "Carousel: 5 Essential AI Tools for 2026", c: "text-rose-500" },
                { icon: Music2, text: "TikTok: 15-second product productivity hack", c: "text-foreground" },
                { icon: Linkedin, text: "LinkedIn: Strategic leadership insights", c: "text-blue-500" },
              ].map((r) => (
                <li key={r.text}>
                  <Link
                    to="/create-post"
                    className="flex items-start gap-2.5 rounded-xl border border-transparent p-2 transition-colors hover:border-border hover:bg-muted/40"
                  >
                    <r.icon className={`mt-0.5 h-4 w-4 shrink-0 ${r.c}`} />
                    <span className="font-medium text-foreground">{r.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              to="/sparkly-ai"
              className="mt-3 flex w-full items-center justify-center rounded-xl bg-muted/60 py-2 text-center text-xs font-semibold text-foreground hover:bg-muted"
            >
              Explore All Prompts
            </Link>
          </SectionCard>

          <SectionCard title="Trending Hashtags" action={<Link to="/analytics" className="text-xs text-primary hover:underline">View all</Link>}>
            <ul className="space-y-2 text-xs">
              {[
                ["#AIWorkflow", "+480%", "bg-rose-500"],
                ["#GrowthMarketing", "+220%", "bg-blue-500"],
                ["#SocialReels", "+120%", "bg-primary"],
                ["#TechTrends", "+95%", "bg-amber-500"],
              ].map(([t, v, c], i) => (
                <li key={t}>
                  <Link to="/analytics" className="flex items-center gap-2.5 rounded-lg p-1.5 hover:bg-muted/50">
                    <span className="w-3 text-center text-[10px] font-bold text-muted-foreground">{i + 1}</span>
                    <span className="flex-1 truncate font-semibold text-foreground">{t}</span>
                    <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">{v}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Quick Launcher">
            <div className="grid grid-cols-3 gap-2">
              {[
                { icon: Plus, label: "Create", c: "bg-amber-500", to: "/create-post" },
                { icon: Sparkles, label: "AI Studio", c: "bg-primary", to: "/sparkly-ai" },
                { icon: Upload, label: "Media", c: "bg-blue-500", to: "/media" },
                { icon: Clock, label: "Schedule", c: "bg-rose-500", to: "/calendar" },
                { icon: Camera, label: "Campaign", c: "bg-indigo-500", to: "/content" },
                { icon: Zap, label: "Automate", c: "bg-emerald-500", to: "/automation" },
              ].map((q) => (
                <Link
                  key={q.label}
                  to={q.to}
                  className="group flex flex-col items-center gap-1.5 rounded-xl border bg-card p-3 text-center transition-all duration-150 hover:bg-muted/50 hover:shadow-xs"
                >
                  <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${q.c} text-white transition-transform group-hover:scale-110`}>
                    <q.icon className="h-4 w-4" />
                  </span>
                  <span className="text-[10px] font-semibold text-foreground">{q.label}</span>
                </Link>
              ))}
            </div>
          </SectionCard>
        </aside>
      </div>
    </AppShell>
  );
}

function MultilineChart() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const series = [
    { color: "var(--primary)", pts: [30, 25, 32, 28, 35, 30, 38] },
    { color: "oklch(0.75 0.18 55)", pts: [22, 26, 30, 27, 32, 34, 33] },
    { color: "oklch(0.7 0.22 330)", pts: [15, 18, 20, 24, 22, 26, 28] },
    { color: "oklch(0.72 0.17 155)", pts: [8, 10, 12, 14, 13, 16, 18] },
  ];
  const w = 640;
  const h = 180;
  const max = 40;

  return (
    <div className="relative flex h-full w-full flex-col justify-between">
      <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full overflow-visible" preserveAspectRatio="none">
        {[0, 1, 2, 3, 4].map((i) => (
          <line
            key={i}
            x1="0"
            x2={w}
            y1={(i * h) / 4}
            y2={(i * h) / 4}
            stroke="currentColor"
            className="text-border/60"
            strokeDasharray="4 4"
          />
        ))}
        {series.map((s, si) => {
          const pts = s.pts
            .map((v, i) => `${(i * w) / 6},${h - (v / max) * (h - 10) - 5}`)
            .join(" ");
          return (
            <g key={si}>
              <polyline
                points={pts}
                fill="none"
                stroke={s.color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {s.pts.map((v, i) => (
                <circle
                  key={i}
                  cx={(i * w) / 6}
                  cy={h - (v / max) * (h - 10) - 5}
                  r="3.5"
                  fill="var(--background)"
                  stroke={s.color}
                  strokeWidth="2"
                />
              ))}
            </g>
          );
        })}
      </svg>
      <div className="mt-2 flex justify-between px-1 text-[10px] font-semibold text-muted-foreground">
        {days.map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
    </div>
  );
}