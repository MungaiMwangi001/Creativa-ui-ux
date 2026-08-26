import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { FileText, Filter, LayoutGrid, List, Plus, Sparkles, MoreHorizontal } from "lucide-react";
import { toast } from "sonner";
import { AppShell } from "@/components/app-shell";
import { SectionCard, PlatformIcon } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const Route = createFileRoute("/content")({
  head: () => ({
    meta: [
      { title: "Content — Creativa" },
      { name: "description", content: "Create, organize, and manage all your content in one place." },
    ],
  }),
  component: ContentPage,
});

const items = [
  { title: "Glowing skin starts here ✨", tag: "Reel", platform: "instagram", status: "Scheduled", date: "May 16, 2025", time: "10:00 AM", reach: "12.4K", eng: "8.6%", grad: "from-orange to-warning" },
  { title: "Behind the scenes of our latest photoshoot! 📸", tag: "Video", platform: "tiktok", status: "Published", date: "May 13, 2025", time: "2:30 PM", reach: "24.1K", eng: "12.3%", grad: "from-brand to-info" },
  { title: "New collection dropping this week! Stay tuned 💙", tag: "Post", platform: "facebook", status: "Draft", date: "May 14, 2025", time: "—", reach: "—", eng: "—", grad: "from-info to-brand-2" },
  { title: "Summer vibes all day long ☀️", tag: "Story", platform: "instagram", status: "Scheduled", date: "May 15, 2025", time: "5:00 PM", reach: "—", eng: "—", grad: "from-warning to-orange" },
  { title: "3 content ideas to boost engagement 🚀", tag: "Carousel", platform: "linkedin", status: "Published", date: "May 12, 2025", time: "11:20 AM", reach: "8.7K", eng: "7.2%", grad: "from-brand to-pink" },
  { title: "Product spotlight: FOAM Cleanser", tag: "Reel", platform: "youtube", status: "Draft", date: "May 14, 2025", time: "—", reach: "—", eng: "—", grad: "from-teal to-info" },
];

const statusStyle: Record<string, string> = {
  Scheduled: "bg-info/15 text-info",
  Published: "bg-success/15 text-success",
  Draft: "bg-brand/10 text-brand",
  Expired: "bg-destructive/15 text-destructive",
};

const tabs = ["All Content", "Posts", "Stories", "Reels", "Shorts", "Carousels", "Drafts", "AI Content"];
const platforms = ["All", "instagram", "tiktok", "facebook", "linkedin", "youtube", "pinterest"];
const statuses = ["All Status", "Scheduled", "Published", "Draft", "Expired"];

function ContentPage() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("All Content");
  const [platform, setPlatform] = useState("All");
  const [status, setStatus] = useState("All Status");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(6);
  const [overviewRange, setOverviewRange] = useState("This Month");

  const filtered = useMemo(() => {
    return items.filter((it) => {
      if (tab === "Drafts" && it.status !== "Draft") return false;
      if (tab === "Reels" && it.tag !== "Reel") return false;
      if (tab === "Carousels" && it.tag !== "Carousel") return false;
      if (tab === "Stories" && it.tag !== "Story") return false;
      if (tab === "Posts" && it.tag !== "Post") return false;
      if (platform !== "All" && it.platform !== platform) return false;
      if (status !== "All Status" && it.status !== status) return false;
      return true;
    });
  }, [tab, platform, status]);

  const toggle = (i: number) => {
    setSelected((s) => {
      const n = new Set(s);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });
  };

  return (
    <AppShell
      icon={<FileText className="h-5 w-5 text-brand" />}
      title="Content"
      subtitle="Create, organize, and manage all your content in one place."
      actions={
        <Button asChild size="icon" className="bg-gradient-brand text-white rounded-full">
          <Link to="/create-post"><Plus className="h-4 w-4" /></Link>
        </Button>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap gap-4 border-b text-sm">
            {tabs.map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`-mb-px border-b-2 pb-3 font-medium transition ${
                  tab === t ? "border-brand text-brand" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">
                  {platform === "All" ? "All Platforms" : platform} ▾
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {platforms.map((p) => (
                  <DropdownMenuItem key={p} onClick={() => setPlatform(p)} className="capitalize">
                    {p}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="flex gap-1">
              {["instagram", "tiktok", "facebook", "linkedin", "youtube", "pinterest"].map((p) => (
                <button key={p} onClick={() => setPlatform(p)} className="transition hover:scale-110">
                  <PlatformIcon platform={p} />
                </button>
              ))}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm">{status} ▾</Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {statuses.map((s) => (
                  <DropdownMenuItem key={s} onClick={() => setStatus(s)}>{s}</DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline" size="sm" onClick={() => toast("Sorted by Date Created")}>
              Date Created
            </Button>
            <Button variant="outline" size="sm" onClick={() => toast("Filters coming soon")}>
              <Filter className="mr-1 h-3.5 w-3.5" /> Filters
            </Button>
            <div className="ml-auto flex gap-1">
              <Button
                size="icon"
                variant={view === "grid" ? "default" : "outline"}
                className={`h-8 w-8 ${view === "grid" ? "bg-brand" : ""}`}
                onClick={() => setView("grid")}
              >
                <LayoutGrid className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant={view === "list" ? "default" : "outline"}
                className={`h-8 w-8 ${view === "list" ? "bg-brand" : ""}`}
                onClick={() => setView("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <SectionCard>
            <div className="grid grid-cols-[24px_1fr_100px_120px_140px_160px_40px] items-center gap-3 border-b pb-2 text-xs font-medium text-muted-foreground">
              <input
                type="checkbox"
                className="rounded"
                checked={selected.size === filtered.length && filtered.length > 0}
                onChange={(e) =>
                  setSelected(e.target.checked ? new Set(filtered.map((_, i) => i)) : new Set())
                }
              />
              <div>Content</div>
              <div>Platform</div>
              <div>Status</div>
              <div>Date</div>
              <div>Performance</div>
              <div></div>
            </div>
            <ul>
              {filtered.map((it, i) => (
                <li
                  key={i}
                  className="grid grid-cols-[24px_1fr_100px_120px_140px_160px_40px] items-center gap-3 border-b border-border/50 py-3 text-sm last:border-0 transition hover:bg-muted/40"
                >
                  <input
                    type="checkbox"
                    className="rounded"
                    checked={selected.has(i)}
                    onChange={() => toggle(i)}
                  />
                  <button
                    onClick={() => navigate({ to: "/create-post" })}
                    className="flex items-center gap-3 text-left"
                  >
                    <div className={`h-14 w-14 shrink-0 rounded-lg bg-gradient-to-br ${it.grad}`} />
                    <div className="min-w-0">
                      <div className="truncate font-medium">{it.title}</div>
                      <Badge variant="secondary" className="mt-1 text-[10px]">{it.tag}</Badge>
                    </div>
                  </button>
                  <button onClick={() => setPlatform(it.platform)} title={`Filter by ${it.platform}`}>
                    <PlatformIcon platform={it.platform} />
                  </button>
                  <button onClick={() => setStatus(it.status)}>
                    <Badge className={`${statusStyle[it.status]} hover:${statusStyle[it.status]} cursor-pointer`}>{it.status}</Badge>
                  </button>
                  <button
                    onClick={() => navigate({ to: "/calendar" })}
                    className="text-left text-xs hover:text-brand"
                  >
                    <div>{it.date}</div>
                    <div className="text-muted-foreground">{it.time}</div>
                  </button>
                  <button
                    onClick={() => navigate({ to: "/analytics" })}
                    className="text-left text-xs hover:text-brand"
                  >
                    <div>Reach <span className="font-semibold">{it.reach}</span></div>
                    <div>Eng. Rate <span className="font-semibold">{it.eng}</span></div>
                  </button>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="icon" variant="ghost" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => navigate({ to: "/create-post" })}>Edit</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toast.success("Duplicated")}>Duplicate</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => navigate({ to: "/analytics" })}>View analytics</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => toast.error("Deleted")}>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="py-10 text-center text-sm text-muted-foreground">No content matches these filters.</li>
              )}
            </ul>
            {selected.size > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-brand/30 bg-brand/5 p-2 text-xs">
                <span className="font-medium">{selected.size} selected</span>
                <Button size="sm" variant="outline" onClick={() => { toast.success(`${selected.size} scheduled`); setSelected(new Set()); }}>Schedule</Button>
                <Button size="sm" variant="outline" onClick={() => { toast.success(`${selected.size} duplicated`); setSelected(new Set()); }}>Duplicate</Button>
                <Button size="sm" variant="outline" onClick={() => { toast.error(`${selected.size} deleted`); setSelected(new Set()); }}>Delete</Button>
                <button className="ml-auto text-muted-foreground hover:text-foreground" onClick={() => setSelected(new Set())}>Clear</button>
              </div>
            )}
            <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
              <div>Showing 1–{filtered.length} of 124 content items</div>
              <div className="flex gap-1">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="h-7 min-w-7 rounded-md border px-2 disabled:opacity-40"
                  disabled={page === 1}
                >‹</button>
                {[1, 2, 3, 21].map((p) => (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={`h-7 min-w-7 rounded-md px-2 ${page === p ? "bg-brand text-white" : "border"}`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  onClick={() => setPage((p) => Math.min(21, p + 1))}
                  className="h-7 min-w-7 rounded-md border px-2 disabled:opacity-40"
                  disabled={page === 21}
                >›</button>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="rounded border px-2 py-1 hover:bg-muted">Show {perPage} per page ▾</button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  {[6, 12, 24, 48].map((n) => (
                    <DropdownMenuItem key={n} onClick={() => setPerPage(n)}>{n} per page</DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </SectionCard>
        </div>

        <aside className="space-y-4">
          <SectionCard title="Content Overview" action={
            <DropdownMenu>
              <DropdownMenuTrigger className="text-xs text-muted-foreground hover:text-foreground">{overviewRange} ▾</DropdownMenuTrigger>
              <DropdownMenuContent>
                {["This Week", "This Month", "Last 3 Months", "This Year"].map((r) => (
                  <DropdownMenuItem key={r} onClick={() => setOverviewRange(r)}>{r}</DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          }>
            <div className="flex items-center gap-4">
              <div className="relative h-28 w-28">
                <svg viewBox="0 0 40 40" className="h-full w-full -rotate-90">
                  <circle cx="20" cy="20" r="16" fill="none" stroke="oklch(0.72 0.17 155)" strokeWidth="6" strokeDasharray="55 45" />
                  <circle cx="20" cy="20" r="16" fill="none" stroke="oklch(0.7 0.15 235)" strokeWidth="6" strokeDasharray="30 70" strokeDashoffset="-55" />
                  <circle cx="20" cy="20" r="16" fill="none" stroke="oklch(0.6 0.22 285)" strokeWidth="6" strokeDasharray="15 85" strokeDashoffset="-85" />
                  <circle cx="20" cy="20" r="16" fill="none" stroke="oklch(0.75 0.18 55)" strokeWidth="6" strokeDasharray="8 92" strokeDashoffset="-100" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-xl font-bold">124</div>
                  <div className="text-[10px] text-muted-foreground">Total</div>
                </div>
              </div>
              <ul className="flex-1 space-y-1.5 text-xs">
                {[["Published", 62, "bg-success", "Published"], ["Scheduled", 34, "bg-info", "Scheduled"], ["Drafts", 18, "bg-brand", "Draft"], ["Expired", 10, "bg-orange", "Expired"]].map(([l, v, c, s]) => (
                  <li key={l as string}>
                    <button
                      onClick={() => setStatus(s as string)}
                      className="flex w-full items-center justify-between rounded px-1 py-0.5 hover:bg-muted"
                    >
                      <span className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${c}`} />{l}</span>
                      <span className="font-medium">{v}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </SectionCard>

          <SectionCard title="Top Performing" action={<Link to="/analytics" className="text-xs text-brand">See All</Link>}>
            <ul className="space-y-3">
              {items.slice(0, 3).map((it, i) => (
                <li key={i}>
                  <Link to="/analytics" className="flex items-center gap-3 rounded-lg p-1 hover:bg-muted/50">
                    <div className={`h-12 w-12 shrink-0 rounded-lg bg-gradient-to-br ${it.grad}`} />
                    <div className="min-w-0 flex-1 text-xs">
                      <div className="truncate font-medium">{it.title}</div>
                      <div className="mt-1 flex gap-3 text-muted-foreground">
                        <span>Reach <b className="text-foreground">{it.reach}</b></span>
                        <span>Eng <b className="text-foreground">{it.eng}</b></span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard className="bg-gradient-brand-soft">
            <div className="mb-2 flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-brand" />
              <span className="font-display font-semibold">AI Content Assistant</span>
              <Badge className="bg-brand-2/15 text-brand-2 hover:bg-brand-2/15">New</Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Need ideas for your next post? Get AI-powered suggestions tailored to your brand.
            </p>
            <Button asChild size="sm" className="mt-3 bg-gradient-brand text-white">
              <Link to="/sparkly-ai">Generate Ideas →</Link>
            </Button>
          </SectionCard>
        </aside>
      </div>
    </AppShell>
  );
}
