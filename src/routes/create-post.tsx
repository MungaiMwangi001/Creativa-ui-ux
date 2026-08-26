import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Sparkles,
  Image as ImageIcon,
  CalendarClock,
  Hash,
  MapPin,
  Smile,
  Send,
  Save,
  X,
  Instagram,
  Facebook,
  Linkedin,
  Music2,
  Youtube,
  Twitter,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionCard } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export const Route = createFileRoute("/create-post")({
  head: () => ({
    meta: [
      { title: "Create Post — Creativa" },
      { name: "description", content: "Compose, schedule and publish posts across all your social channels." },
    ],
  }),
  component: CreatePost,
});

const PLATFORMS = [
  { id: "instagram", label: "Instagram", icon: Instagram, color: "text-pink" },
  { id: "tiktok", label: "TikTok", icon: Music2, color: "text-foreground" },
  { id: "facebook", label: "Facebook", icon: Facebook, color: "text-info" },
  { id: "linkedin", label: "LinkedIn", icon: Linkedin, color: "text-info" },
  { id: "youtube", label: "YouTube", icon: Youtube, color: "text-destructive" },
  { id: "x", label: "X", icon: Twitter, color: "text-foreground" },
];

function CreatePost() {
  const navigate = useNavigate();
  const [caption, setCaption] = useState("");
  const [selected, setSelected] = useState<string[]>(["instagram", "tiktok"]);
  const [scheduleAt, setScheduleAt] = useState("");

  const toggle = (id: string) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const publish = (mode: "now" | "schedule" | "draft") => {
    if (!caption.trim()) {
      toast.error("Add a caption before publishing.");
      return;
    }
    if (mode !== "draft" && selected.length === 0) {
      toast.error("Pick at least one platform.");
      return;
    }
    const label =
      mode === "now"
        ? `Published to ${selected.length} channel${selected.length > 1 ? "s" : ""} 🎉`
        : mode === "schedule"
          ? `Scheduled for ${scheduleAt || "later"} ✨`
          : "Saved to drafts";
    toast.success(label);
    setTimeout(() => navigate({ to: mode === "draft" ? "/content" : "/calendar" }), 500);
  };

  const suggestions = [
    "Behind the scenes of our latest photoshoot 📸",
    "5 skincare tips that changed my routine ✨",
    "Monday motivation: your reminder to start ☕",
  ];

  return (
    <AppShell
      icon={<Sparkles className="h-5 w-5 text-brand" />}
      title="Create Post"
      subtitle="Compose once, publish everywhere."
      actions={
        <Button asChild variant="outline">
          <Link to="/">
            <X className="mr-1 h-4 w-4" /> Cancel
          </Link>
        </Button>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 space-y-6">
          <SectionCard title="Choose channels">
            <div className="flex flex-wrap gap-2">
              {PLATFORMS.map((p) => {
                const on = selected.includes(p.id);
                return (
                  <button
                    key={p.id}
                    onClick={() => toggle(p.id)}
                    className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-sm font-medium transition ${
                      on
                        ? "border-brand bg-brand/10 text-brand shadow-glow"
                        : "border-border/60 hover:bg-accent"
                    }`}
                  >
                    <p.icon className={`h-4 w-4 ${on ? "text-brand" : p.color}`} />
                    {p.label}
                  </button>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard title="Compose">
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write something amazing..."
              rows={8}
              className="w-full resize-none rounded-xl border border-border bg-background p-4 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {[
                  { icon: ImageIcon, label: "Media" },
                  { icon: Hash, label: "Hashtags" },
                  { icon: MapPin, label: "Location" },
                  { icon: Smile, label: "Emoji" },
                ].map((b) => (
                  <button
                    key={b.label}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 px-2.5 py-1.5 text-xs font-medium hover:bg-accent"
                  >
                    <b.icon className="h-3.5 w-3.5" /> {b.label}
                  </button>
                ))}
              </div>
              <span className="text-xs text-muted-foreground">{caption.length} / 2200</span>
            </div>
          </SectionCard>

          <SectionCard title="Schedule">
            <div className="flex flex-wrap items-center gap-3">
              <input
                type="datetime-local"
                value={scheduleAt}
                onChange={(e) => setScheduleAt(e.target.value)}
                className="rounded-xl border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              />
              <Badge className="bg-brand/10 text-brand hover:bg-brand/10">
                <Sparkles className="mr-1 h-3 w-3" /> Best time: 6:30 PM
              </Badge>
            </div>
          </SectionCard>

          <div className="flex flex-wrap gap-2">
            <Button
              className="bg-gradient-brand text-white shadow-glow"
              onClick={() => publish("now")}
            >
              <Send className="mr-1.5 h-4 w-4" /> Publish now
            </Button>
            <Button variant="outline" onClick={() => publish("schedule")}>
              <CalendarClock className="mr-1.5 h-4 w-4" /> Schedule
            </Button>
            <Button variant="ghost" onClick={() => publish("draft")}>
              <Save className="mr-1.5 h-4 w-4" /> Save draft
            </Button>
          </div>
        </div>

        <aside className="space-y-4">
          <SectionCard title="Preview">
            <div className="rounded-2xl border border-border/60 bg-gradient-to-br from-accent to-background p-4">
              <div className="mb-3 flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-brand" />
                <div className="text-sm">
                  <div className="font-semibold">@tiana.kor</div>
                  <div className="text-xs text-muted-foreground">Just now</div>
                </div>
              </div>
              <div className="aspect-square rounded-xl bg-gradient-to-br from-orange via-pink to-brand-2" />
              <p className="mt-3 whitespace-pre-wrap text-sm">
                {caption || "Your caption preview will appear here…"}
              </p>
            </div>
          </SectionCard>

          <SectionCard title="SparklyAI suggestions" className="bg-gradient-brand-soft">
            <ul className="space-y-2 text-sm">
              {suggestions.map((s) => (
                <li key={s}>
                  <button
                    onClick={() => setCaption(s)}
                    className="w-full rounded-lg bg-card p-2.5 text-left transition hover:shadow-card"
                  >
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </SectionCard>
        </aside>
      </div>
    </AppShell>
  );
}
