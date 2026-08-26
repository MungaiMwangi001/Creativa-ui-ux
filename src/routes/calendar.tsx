import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Filter, Share2, Plus } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { SectionCard, PlatformIcon } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/calendar")({
  head: () => ({
    meta: [
      { title: "Calendar — Creativa" },
      { name: "description", content: "Plan, schedule, and manage content across all your platforms." },
    ],
  }),
  component: CalendarPage,
});

const initialDays = [
  { d: "Mon", n: 12 },
  { d: "Tue", n: 13 },
  { d: "Wed", n: 14 },
  { d: "Thu", n: 15 },
  { d: "Fri", n: 16 },
  { d: "Sat", n: 17 },
  { d: "Sun", n: 18 },
];
const hours = ["9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM", "4 PM", "5 PM", "6 PM"];

type Event = { day: number; hour: number; span: number; title: string; time: string; platform: string; grad: string };
const events: Event[] = [
  { day: 0, hour: 0.5, span: 2, title: "Productivity tips to start your week", time: "9:30 AM", platform: "linkedin", grad: "from-info to-brand" },
  { day: 1, hour: 0, span: 2, title: "Behind the scenes 📸", time: "9:00 AM", platform: "instagram", grad: "from-pink to-orange" },
  { day: 2, hour: 0.25, span: 2, title: "Quick tutorial coming your way", time: "9:15 AM", platform: "tiktok", grad: "from-foreground to-info" },
  { day: 3, hour: 0, span: 2, title: "Client success story 💙", time: "9:00 AM", platform: "instagram", grad: "from-info to-brand-2" },
  { day: 4, hour: 0.5, span: 2, title: "Inspiration mood board ✨", time: "9:30 AM", platform: "pinterest", grad: "from-destructive to-pink" },
  { day: 5, hour: 1, span: 1.5, title: "Industry insights", time: "10:00 AM", platform: "linkedin", grad: "from-info to-brand" },
  { day: 0, hour: 3, span: 2, title: "New video is live now! 🎉", time: "12:00 PM", platform: "youtube", grad: "from-destructive to-orange" },
  { day: 1, hour: 3.5, span: 2, title: "Skincare Routine 101", time: "12:30 PM", platform: "instagram", grad: "from-pink to-brand-2" },
  { day: 2, hour: 3, span: 2, title: "Professional growth strategies", time: "12:00 PM", platform: "linkedin", grad: "from-info to-brand" },
  { day: 3, hour: 3.5, span: 2, title: "Product spotlight 🍊", time: "12:30 PM", platform: "tiktok", grad: "from-orange to-warning" },
  { day: 4, hour: 3, span: 2, title: "Day in my life as a creator", time: "12:00 PM", platform: "tiktok", grad: "from-foreground to-brand" },
  { day: 0, hour: 6, span: 2, title: "Trending sound alert 🎶", time: "3:00 PM", platform: "tiktok", grad: "from-orange to-pink" },
  { day: 1, hour: 6.5, span: 2, title: "Join our webinar live", time: "3:30 PM", platform: "facebook", grad: "from-info to-brand" },
  { day: 2, hour: 6, span: 2, title: "Summer vibes mood board", time: "3:00 PM", platform: "pinterest", grad: "from-destructive to-pink" },
  { day: 3, hour: 6.5, span: 2, title: "Leadership lessons", time: "3:30 PM", platform: "linkedin", grad: "from-info to-brand-2" },
  { day: 4, hour: 6, span: 2, title: "Q&A with the team", time: "3:00 PM", platform: "youtube", grad: "from-destructive to-orange" },
  { day: 5, hour: 6.5, span: 2, title: "Weekend vibes ☀️", time: "3:30 PM", platform: "instagram", grad: "from-warning to-orange" },
];

const weekLabels = [
  "May 5 – May 11, 2025",
  "May 12 – May 18, 2025",
  "May 19 – May 25, 2025",
  "May 26 – Jun 1, 2025",
];
const viewModes = ["Day", "Week", "Month"] as const;

function CalendarPage() {
  const navigate = useNavigate();
  const [activeDay, setActiveDay] = useState(2);
  const [weekIdx, setWeekIdx] = useState(1);
  const [view, setView] = useState<(typeof viewModes)[number]>("Week");
  const [selected, setSelected] = useState<Event>(events[7]);

  const goToday = () => {
    setWeekIdx(1);
    setActiveDay(2);
    toast.success("Jumped to today");
  };

  return (
    <AppShell
      icon={<CalendarIcon className="h-5 w-5 text-brand" />}
      title="Calendar"
      subtitle="Plan, schedule, and manage your content across all platforms."
      actions={
        <Button asChild className="bg-gradient-brand text-white">
          <Link to="/create-post">
            <Plus className="mr-1 h-4 w-4" /> New Post
          </Link>
        </Button>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={goToday}>Today</Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setWeekIdx((i) => Math.max(0, i - 1))}
              disabled={weekIdx === 0}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8"
              onClick={() => setWeekIdx((i) => Math.min(weekLabels.length - 1, i + 1))}
              disabled={weekIdx === weekLabels.length - 1}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="sm">{weekLabels[weekIdx]}</Button>
            <div className="flex gap-1 rounded-md border p-0.5">
              {viewModes.map((m) => (
                <button
                  key={m}
                  onClick={() => setView(m)}
                  className={`rounded px-2 py-1 text-xs font-medium transition ${
                    view === m ? "bg-brand text-white" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => toast("Filters coming soon")}>
                <Filter className="mr-1 h-3.5 w-3.5" /> Filters
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                  toast.success("Calendar link copied");
                }}
              >
                <Share2 className="mr-1 h-3.5 w-3.5" /> Share Calendar
              </Button>
            </div>
          </div>

          <SectionCard>
            <div className="overflow-hidden rounded-xl border border-border/60">
              <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b bg-muted/40 text-xs">
                <div className="p-2 text-muted-foreground">GMT+2</div>
                {initialDays.map((d, i) => (
                  <button
                    key={d.n}
                    onClick={() => setActiveDay(i)}
                    className="p-2 text-center transition hover:bg-muted"
                  >
                    <div className="text-muted-foreground">{d.d}</div>
                    <div
                      className={`mx-auto mt-1 flex h-7 w-7 items-center justify-center rounded-full text-sm font-semibold ${
                        activeDay === i ? "bg-brand text-white" : ""
                      }`}
                    >
                      {d.n}
                    </div>
                  </button>
                ))}
              </div>
              <div className="relative grid grid-cols-[60px_repeat(7,1fr)] text-xs">
                {hours.map((h) => (
                  <div key={h} className="contents">
                    <div className="border-b border-border/60 p-2 text-right text-muted-foreground">{h}</div>
                    {initialDays.map((_, di) => (
                      <button
                        key={di}
                        onClick={() => navigate({ to: "/create-post" })}
                        className="h-16 border-b border-l border-border/40 transition hover:bg-brand/5"
                        aria-label={`Create post at ${h}`}
                      />
                    ))}
                  </div>
                ))}
                <div className="pointer-events-none absolute inset-0 grid grid-cols-[60px_repeat(7,1fr)]">
                  <div />
                  {initialDays.map((_, di) => (
                    <div key={di} className="relative">
                      {events
                        .filter((e) => e.day === di)
                        .map((e, idx) => {
                          const isSel = selected === e;
                          return (
                            <button
                              key={idx}
                              onClick={() => setSelected(e)}
                              className={`pointer-events-auto absolute left-1 right-1 rounded-lg bg-gradient-to-br ${e.grad} p-1.5 text-left text-[10px] text-white shadow-card transition hover:scale-[1.02] ${
                                isSel ? "ring-2 ring-brand ring-offset-2" : ""
                              }`}
                              style={{ top: `${e.hour * 64}px`, height: `${e.span * 64 - 6}px` }}
                            >
                              <div className="flex items-center gap-1">
                                <PlatformIcon platform={e.platform} className="h-4 w-4 text-[8px]" />
                                <span className="font-medium">{e.time}</span>
                              </div>
                              <div className="mt-1 line-clamp-2 font-semibold leading-tight">{e.title}</div>
                            </button>
                          );
                        })}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-warning/15 p-3 text-sm">
              <div className="flex items-center gap-2">
                <span>⭐</span>
                <div className="font-semibold">Best Time to Post</div>
              </div>
              <div className="text-xs text-muted-foreground">Engagement usually higher at this time</div>
              <div className="mt-2 flex gap-1">
                {Array.from({ length: 14 }).map((_, i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full ${i > 3 && i < 10 ? "bg-orange" : "bg-warning/40"}`}
                  />
                ))}
              </div>
            </div>
          </SectionCard>
        </div>

        <SectionCard>
          <div className="flex items-center gap-2">
            <PlatformIcon platform={selected.platform} />
            <div className="flex-1">
              <div className="font-semibold">{selected.title}</div>
              <div className="text-xs text-muted-foreground">
                {initialDays[selected.day].d}, May {initialDays[selected.day].n}, 2025 · {selected.time}
              </div>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link to="/create-post">Edit</Link>
            </Button>
          </div>
          <div className={`mt-4 aspect-square overflow-hidden rounded-xl bg-gradient-to-br ${selected.grad}`} />
          <div className="mt-4 space-y-2">
            <div className="text-sm">Start your day with radiant skin ✨</div>
            <div className="text-xs text-muted-foreground">
              These 3 steps changed my routine forever! What's your go-to skincare tip? 💫
            </div>
            <div className="flex flex-wrap gap-1 text-xs text-brand">
              <span>#SkincareRoutine</span>
              <span>#GlowingSkin</span>
              <span>#SelfCare</span>
            </div>
          </div>
          <div className="mt-4 border-t pt-4">
            <div className="mb-2 text-sm font-semibold">Performance Prediction</div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Expected engagement</span>
              <Badge className="bg-success/15 text-success hover:bg-success/15">Very High</Badge>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[["8.6%", "Engagement"], ["12.4K", "Reach"], ["2.1K", "Likes"]].map(([v, l]) => (
                <div key={l as string}>
                  <div className="font-display text-lg font-bold">{v}</div>
                  <div className="text-[10px] text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
            <Button asChild variant="secondary" className="mt-4 w-full">
              <Link to="/analytics">View Post Details →</Link>
            </Button>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}
