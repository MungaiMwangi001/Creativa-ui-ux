import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import {
  BarChart3, Users, Heart, MousePointerClick, UserPlus, Eye, Share2, Filter,
  ChevronDown,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatCard, Sparkline, SectionCard, PlatformIcon } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useLocalStorage } from "@/hooks/local-storage";

export const Route = createFileRoute("/analytics")({
  head: () => ({
    meta: [
      { title: "Analytics — Creativa" },
      { name: "description", content: "Track performance, get insights, and grow your brand with data." },
    ],
  }),
  component: AnalyticsPage,
});

// --- One dataset per date range. Swapping the range = swapping this whole object. ---
type Stat = { value: string; delta: string; spark: number[] };
type Post = { grad: string; eng: string; platform: string };

type AnalyticsDataset = {
  id: string;
  label: string;
  stats: {
    reach: Stat; engagement: Stat; visits: Stat; ctr: Stat; followers: Stat; impressions: Stat;
  };
  posts: Post[];
};

const DATASETS: AnalyticsDataset[] = [
  {
    id: "this-week", label: "May 8 – May 14, 2025",
    stats: {
      reach: { value: "125.6K", delta: "+18.6%", spark: [80, 85, 90, 100, 110, 118, 125] },
      engagement: { value: "23.7K", delta: "+26.4%", spark: [15, 17, 19, 20, 21, 22, 23] },
      visits: { value: "9,845", delta: "+14.8%", spark: [6, 7, 7.5, 8, 8.5, 9, 9.8] },
      ctr: { value: "7.45%", delta: "+9.3%", spark: [5, 5.5, 6, 6.3, 6.8, 7.1, 7.4] },
      followers: { value: "3,276", delta: "+21.7%", spark: [2, 2.3, 2.5, 2.8, 3, 3.1, 3.2] },
      impressions: { value: "245.8K", delta: "+15.2%", spark: [180, 195, 210, 220, 230, 240, 245] },
    },
    posts: [
      { grad: "from-orange to-warning", eng: "9.8%", platform: "instagram" },
      { grad: "from-brand to-info", eng: "8.7%", platform: "tiktok" },
      { grad: "from-info to-brand-2", eng: "7.1%", platform: "facebook" },
      { grad: "from-warning to-teal", eng: "6.3%", platform: "instagram" },
      { grad: "from-pink to-destructive", eng: "5.9%", platform: "youtube" },
    ],
  },
  {
    id: "last-week", label: "Apr 30 – May 7, 2025",
    stats: {
      reach: { value: "98.2K", delta: "+6.1%", spark: [70, 74, 78, 82, 88, 92, 98] },
      engagement: { value: "17.9K", delta: "+11.0%", spark: [12, 13, 14, 15, 16, 17, 18] },
      visits: { value: "7,210", delta: "+4.2%", spark: [5, 5.4, 5.8, 6.2, 6.6, 7, 7.2] },
      ctr: { value: "6.61%", delta: "+2.0%", spark: [5, 5.2, 5.6, 5.9, 6.1, 6.4, 6.6] },
      followers: { value: "2,140", delta: "+9.4%", spark: [1.4, 1.6, 1.8, 1.9, 2, 2.1, 2.1] },
      impressions: { value: "203.4K", delta: "+7.7%", spark: [150, 160, 170, 180, 190, 198, 203] },
    },
    posts: [
      { grad: "from-info to-brand-2", eng: "8.1%", platform: "facebook" },
      { grad: "from-brand to-info", eng: "7.4%", platform: "tiktok" },
      { grad: "from-orange to-warning", eng: "6.9%", platform: "instagram" },
      { grad: "from-pink to-destructive", eng: "5.2%", platform: "youtube" },
      { grad: "from-warning to-teal", eng: "4.8%", platform: "instagram" },
    ],
  },
  {
    id: "last-30", label: "Apr 14 – May 14, 2025",
    stats: {
      reach: { value: "410.9K", delta: "+22.3%", spark: [260, 290, 320, 350, 375, 395, 411] },
      engagement: { value: "76.5K", delta: "+30.1%", spark: [40, 48, 55, 62, 68, 72, 76] },
      visits: { value: "31,050", delta: "+19.6%", spark: [18, 21, 24, 26, 28, 29, 31] },
      ctr: { value: "7.02%", delta: "+5.8%", spark: [5.5, 5.8, 6.1, 6.4, 6.7, 6.9, 7] },
      followers: { value: "11,830", delta: "+28.4%", spark: [7, 8, 9, 9.8, 10.5, 11.2, 11.8] },
      impressions: { value: "980.2K", delta: "+24.0%", spark: [650, 700, 760, 820, 880, 930, 980] },
    },
    posts: [
      { grad: "from-brand to-info", eng: "10.2%", platform: "tiktok" },
      { grad: "from-orange to-warning", eng: "9.8%", platform: "instagram" },
      { grad: "from-info to-brand-2", eng: "8.9%", platform: "facebook" },
      { grad: "from-warning to-teal", eng: "7.6%", platform: "instagram" },
      { grad: "from-pink to-destructive", eng: "6.4%", platform: "youtube" },
    ],
  },
];

const ALL_PLATFORMS = ["instagram", "tiktok", "facebook", "linkedin", "youtube", "pinterest"];

const PLATFORM_BREAKDOWN: [string, string][] = [
  ["Instagram", "42.5%"], ["TikTok", "23.6%"], ["Facebook", "15.8%"],
  ["YouTube", "9.1%"], ["LinkedIn", "6.0%"], ["Others", "3.0%"],
];

function AnalyticsPage() {
  const [rangeId, setRangeId] = useLocalStorage("analytics-range", "this-week");
  const [selectedPlatforms, setSelectedPlatforms] = useLocalStorage<string[]>("analytics-platforms", []);

  const dataset = DATASETS.find((d) => d.id === rangeId) ?? DATASETS[0];
  const s = dataset.stats;

  const visiblePosts = dataset.posts.filter(
    (p) => selectedPlatforms.length === 0 || selectedPlatforms.includes(p.platform)
  );

  function togglePlatform(p: string) {
    setSelectedPlatforms((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]));
  }

  return (
    <AppShell
      icon={<BarChart3 className="h-5 w-5 text-brand" />}
      title="Analytics"
      subtitle="Track performance, get insights, and grow your brand."
      actions={
        <>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm">{dataset.label} <ChevronDown className="ml-1 h-3.5 w-3.5" /></Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-56 p-1">
              {DATASETS.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setRangeId(d.id)}
                  className={`block w-full rounded-md px-2 py-1.5 text-left text-sm ${
                    d.id === rangeId ? "bg-brand/10 font-medium text-brand" : "hover:bg-accent"
                  }`}
                >
                  {d.label}
                </button>
              ))}
            </PopoverContent>
          </Popover>
          <Button variant="outline" size="sm" onClick={() => toast.success("Report link copied to clipboard")}>
            <Share2 className="mr-1 h-3.5 w-3.5" /> Share Report
          </Button>
          <Button variant="outline" size="sm" onClick={() => toast.info("Advanced filters are coming soon")}>
            <Filter className="mr-1 h-3.5 w-3.5" /> Filters
          </Button>
        </>
      }
    >
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <Button
          variant={selectedPlatforms.length === 0 ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedPlatforms([])}
        >
          All Platforms
        </Button>
        <div className="flex gap-1">
          {ALL_PLATFORMS.map((p) => (
            <button
              key={p}
              onClick={() => togglePlatform(p)}
              className={`rounded-full ring-offset-2 transition ${
                selectedPlatforms.includes(p) ? "ring-2 ring-brand" : "opacity-50 hover:opacity-100"
              }`}
            >
              <PlatformIcon platform={p} />
            </button>
          ))}
        </div>
        <div className="ml-auto text-sm">
          Compared to <span className="rounded-lg border px-2 py-1 text-xs text-muted-foreground">Previous period</span>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard icon={<Users className="h-4 w-4" />} label="Total Reach" value={s.reach.value} delta={s.reach.delta} accent="info" spark={<Sparkline data={s.reach.spark} color="oklch(0.7 0.15 235)" />} />
        <StatCard icon={<Heart className="h-4 w-4" />} label="Total Engagement" value={s.engagement.value} delta={s.engagement.delta} accent="pink" spark={<Sparkline data={s.engagement.spark} color="oklch(0.72 0.2 350)" />} />
        <StatCard icon={<UserPlus className="h-4 w-4" />} label="Profile Visits" value={s.visits.value} delta={s.visits.delta} accent="orange" spark={<Sparkline data={s.visits.spark} color="oklch(0.75 0.18 55)" />} />
        <StatCard icon={<MousePointerClick className="h-4 w-4" />} label="Click-Through" value={s.ctr.value} delta={s.ctr.delta} accent="brand" spark={<Sparkline data={s.ctr.spark} color="var(--brand)" />} />
        <StatCard icon={<UserPlus className="h-4 w-4" />} label="New Followers" value={s.followers.value} delta={s.followers.delta} accent="info" spark={<Sparkline data={s.followers.spark} color="oklch(0.7 0.15 235)" />} />
        <StatCard icon={<Eye className="h-4 w-4" />} label="Impressions" value={s.impressions.value} delta={s.impressions.delta} accent="warning" spark={<Sparkline data={s.impressions.spark} color="oklch(0.75 0.18 55)" />} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-6">
          <SectionCard title="Top Performing Posts" action={<button className="text-xs text-brand" onClick={() => toast.info("Full post library coming soon")}>View All Posts →</button>}>
            {visiblePosts.length === 0 ? (
              <div className="p-6 text-center text-sm text-muted-foreground">No posts for the selected platforms.</div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {visiblePosts.map((p, i) => (
                  <div key={i} className="overflow-hidden rounded-xl border">
                    <div className={`relative aspect-square bg-linear-to-br ${p.grad}`}>
                      <PlatformIcon platform={p.platform} className="absolute left-2 top-2 h-5 w-5" />
                    </div>
                    <div className="p-2 text-xs">
                      <div className="text-muted-foreground">Eng. Rate</div>
                      <div className="font-display text-lg font-bold">{p.eng}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </SectionCard>

          <SectionCard title="Engagement Benchmarking" action={<button className="text-xs text-brand" onClick={() => toast.info("Full benchmarking report coming soon")}>View Full Report →</button>}>
            <div className="mb-2 flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-brand" /> Your Account</span>
              <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-muted-foreground" /> Industry Avg.</span>
            </div>
            <div className="grid grid-cols-5 gap-4">
              {[
                ["Engagement Rate", "7.45%", "3.90%"],
                ["Reach Rate", "12.34%", "6.10%"],
                ["Impression Rate", "18.75%", "9.20%"],
                ["CTR", "7.45%", "2.80%"],
                ["Follower Growth", "4.32%", "2.10%"],
              ].map(([l, y, ind]) => {
                const yv = parseFloat(y);
                const iv = parseFloat(ind);
                return (
                  <div key={l} className="flex flex-col items-center">
                    <div className="flex h-32 items-end gap-1">
                      <div className="w-6 rounded-t bg-brand" style={{ height: `${yv * 5}px` }} />
                      <div className="w-6 rounded-t bg-muted" style={{ height: `${iv * 5}px` }} />
                    </div>
                    <div className="mt-2 text-center text-[10px]">
                      <div className="font-semibold text-brand">{y}</div>
                      <div className="text-muted-foreground">{ind}</div>
                      <div className="mt-1 text-muted-foreground">{l}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 rounded-xl bg-success/10 p-3 text-sm">
              🏆 You're outperforming the industry average in 4 out of 5 metrics! 🎉
            </div>
          </SectionCard>

          <SectionCard title="Competitors" action={<button className="text-xs text-brand" onClick={() => toast.info("Full competitor analysis coming soon")}>View Full Analysis →</button>}>
            <table className="w-full text-sm">
              <thead className="text-xs text-muted-foreground">
                <tr className="border-b"><th className="py-2 text-left">Account</th><th>Followers</th><th>Eng. Rate</th><th>Top Platform</th></tr>
              </thead>
              <tbody>
                {[
                  ["Glow Skin Co.", "@glowskinco", "128K", "4.8%", "instagram"],
                  ["Luxe Beauty", "@luxebeauty", "96K", "3.2%", "tiktok"],
                  ["Pure Essentials", "@pureessentials", "74K", "2.7%", "instagram"],
                  ["Your Account", "@creativa.hq", "12.4K", "7.45%", "instagram"],
                ].map(([n, h, f, e, p]) => (
                  <tr key={n} className="border-b last:border-0">
                    <td className="py-2">
                      <div className="font-medium">{n}</div>
                      <div className="text-xs text-muted-foreground">{h}</div>
                    </td>
                    <td>{f}</td>
                    <td className={n === "Your Account" ? "font-semibold text-success" : ""}>{e}</td>
                    <td><PlatformIcon platform={p} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </div>

        <aside className="space-y-6">
          <SectionCard title="Platform Breakdown">
            <div className="flex items-center gap-4">
              <div className="relative h-32 w-32">
                <svg viewBox="0 0 40 40" className="h-full w-full -rotate-90">
                  <circle cx="20" cy="20" r="16" fill="none" stroke="oklch(0.72 0.2 350)" strokeWidth="6" strokeDasharray="42 58" />
                  <circle cx="20" cy="20" r="16" fill="none" stroke="var(--foreground)" strokeWidth="6" strokeDasharray="24 76" strokeDashoffset="-42" />
                  <circle cx="20" cy="20" r="16" fill="none" stroke="var(--info)" strokeWidth="6" strokeDasharray="16 84" strokeDashoffset="-66" />
                  <circle cx="20" cy="20" r="16" fill="none" stroke="var(--destructive)" strokeWidth="6" strokeDasharray="9 91" strokeDashoffset="-82" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-lg font-bold">{s.reach.value}</div>
                  <div className="text-[10px] text-muted-foreground">Total Reach</div>
                </div>
              </div>
              <ul className="flex-1 space-y-1 text-xs">
                {PLATFORM_BREAKDOWN.map(([l, v]) => {
                  const matches = selectedPlatforms.length === 0 || selectedPlatforms.includes(l.toLowerCase());
                  return (
                    <li key={l} className={`flex justify-between ${matches ? "" : "text-muted-foreground/40"}`}>
                      <span>{l}</span><span className="font-medium">{v}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </SectionCard>

          <SectionCard title="Sentiment">
            <div className="flex items-center gap-4">
              <div className="relative h-28 w-28">
                <div className="absolute inset-0 rounded-full bg-linear-to-tr from-success via-warning to-destructive" />
                <div className="absolute inset-3 flex flex-col items-center justify-center rounded-full bg-card">
                  <div className="text-lg font-bold">2.4K</div>
                  <div className="text-[10px] text-muted-foreground">Total Mentions</div>
                </div>
              </div>
              <ul className="flex-1 space-y-1 text-xs">
                {[["Positive", "68%", "text-success"], ["Neutral", "21%", "text-warning-foreground"], ["Negative", "11%", "text-destructive"]].map(([l, v, c]) => (
                  <li key={l} className={`flex justify-between ${c}`}><span>{l}</span><span className="font-medium">{v}</span></li>
                ))}
              </ul>
            </div>
          </SectionCard>

          <SectionCard title="Audience">
            <div className="mb-4">
              <div className="text-xs font-medium">Gender</div>
              <ul className="mt-2 space-y-1 text-xs">
                {[["Female", 72.4, "bg-pink"], ["Male", 24.1, "bg-info"], ["Other", 3.5, "bg-brand-2"]].map(([l, v, c]) => (
                  <li key={l as string}>
                    <div className="flex justify-between"><span>{l}</span><span className="font-medium">{v}%</span></div>
                    <div className="mt-1 h-1.5 rounded-full bg-muted"><div className={`h-full rounded-full ${c}`} style={{ width: `${v}%` }} /></div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mb-2 text-xs font-medium">Age Distribution</div>
              <div className="flex h-24 items-end gap-1">
                {[2.1, 24.8, 38.6, 22.3, 9.2, 3].map((v, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-1">
                    <div className="w-full rounded-t bg-brand-2/80" style={{ height: `${v * 2}px` }} />
                    <span className="text-[9px] text-muted-foreground">{["13-17", "18-24", "25-34", "35-44", "45-54", "55+"][i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </aside>
      </div>
    </AppShell>
  );
}