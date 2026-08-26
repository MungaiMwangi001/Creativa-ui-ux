import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { toast } from "sonner";
import { useLocalStorage } from "@/hooks/local-storage";
import {
  Inbox as InboxIcon,
  Filter,
  Send,
  Bookmark,
  Tag,
  ShoppingBag,
  Ban,
  Star,
  MoreHorizontal,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionCard, PlatformIcon } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const Route = createFileRoute("/inbox")({
  head: () => ({
    meta: [
      { title: "Inbox — Creativa" },
      { name: "description", content: "Manage all your messages, comments and mentions in one place." },
    ],
  }),
  component: InboxPage,
});

type Message = { from: "them" | "me"; text: string; time: string };

type Thread = {
  id: number;
  name: string;
  handle: string;
  msg: string;
  time: string;
  unread: number;
  platform: string;
  starred: boolean;
  posts: string;
  followers: string;
  following: string;
  messages: Message[];
};

const initialThreads: Thread[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    handle: "@sarah.johnson",
    msg: "Love this new collection! 😍",
    time: "2m",
    unread: 1,
    platform: "instagram",
    starred: false,
    posts: "142",
    followers: "12.4K",
    following: "980",
    messages: [
      { from: "them", text: "Love this new collection! 😍", time: "11:32 AM" },
      { from: "me", text: "Hi Sarah! 👋 Thank you so much! Available Friday, May 17 at 10AM EST.", time: "11:35 AM" },
      { from: "them", text: "Amazing! Can't wait 🎉", time: "11:36 AM" },
    ],
  },
  {
    id: 2,
    name: "Mike Brown",
    handle: "@mike.brown",
    msg: "Do you ship internationally?",
    time: "15m",
    unread: 2,
    platform: "tiktok",
    starred: false,
    posts: "58",
    followers: "3.1K",
    following: "212",
    messages: [{ from: "them", text: "Do you ship internationally?", time: "9:10 AM" }],
  },
  {
    id: 3,
    name: "Priya Sharma",
    handle: "@priya.sharma",
    msg: "Can't wait to try this! ✨",
    time: "1h",
    unread: 0,
    platform: "facebook",
    starred: false,
    posts: "215",
    followers: "8.9K",
    following: "430",
    messages: [{ from: "them", text: "Can't wait to try this! ✨", time: "10:15 AM" }],
  },
  {
    id: 4,
    name: "James Wilson",
    handle: "@james.wilson",
    msg: "What camera do you use?",
    time: "2h",
    unread: 0,
    platform: "x",
    starred: true,
    posts: "89",
    followers: "1.2K",
    following: "150",
    messages: [{ from: "them", text: "What camera do you use?", time: "8:45 AM" }],
  },
  {
    id: 5,
    name: "Emily Davis",
    handle: "@emily.davis",
    msg: "Great tutorial! Super helpful 👍",
    time: "3h",
    unread: 0,
    platform: "youtube",
    starred: false,
    posts: "312",
    followers: "45.2K",
    following: "820",
    messages: [{ from: "them", text: "Great tutorial! Super helpful 👍", time: "7:20 AM" }],
  },
  {
    id: 6,
    name: "Linda Martinez",
    handle: "@linda.martinez",
    msg: "Thanks for the tips!",
    time: "5h",
    unread: 0,
    platform: "instagram",
    starred: false,
    posts: "74",
    followers: "5.6K",
    following: "310",
    messages: [{ from: "them", text: "Thanks for the tips!", time: "5:12 AM" }],
  },
  {
    id: 7,
    name: "Robert Taylor",
    handle: "@robert.taylor",
    msg: "Is the 10% off still available?",
    time: "1d",
    unread: 0,
    platform: "facebook",
    starred: false,
    posts: "19",
    followers: "890",
    following: "120",
    messages: [{ from: "them", text: "Is the 10% off still available?", time: "Yesterday" }],
  },
];

const FILTERS = ["All", "IG", "FB", "TT"] as const;
const FILTER_TO_PLATFORM: Record<string, string | null> = {
  All: null,
  IG: "instagram",
  FB: "facebook",
  TT: "tiktok",
};

function InboxPage() {
  const [threads, setThreads] = useLocalStorage<Thread[]>("inbox-threads", initialThreads);
  const [activeId, setActiveId] = useState<number>(initialThreads[0].id);
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>("All");
  const [draft, setDraft] = useState("");

  const active = threads.find((t: Thread) => t.id === activeId) ?? threads[0];

  const targetPlatform = FILTER_TO_PLATFORM[activeFilter];
  const visibleThreads = targetPlatform
    ? threads.filter((t: Thread) => t.platform === targetPlatform)
    : threads;

  function updateActive(patch: Partial<Thread>) {
    setThreads((prev: Thread[]) => prev.map((t: Thread) => (t.id === active.id ? { ...t, ...patch } : t)));
  }

  function handleSelectThread(id: number) {
    setActiveId(id);
    setThreads((prev: Thread[]) => prev.map((t: Thread) => (t.id === id ? { ...t, unread: 0 } : t)));
  }

  function toggleStar() {
    updateActive({ starred: !active.starred });
    toast.success(active.starred ? "Removed from starred" : "Starred conversation");
  }

  function handleSend() {
    if (!draft.trim()) return;

    const currentTime = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
    const newMsg: Message = { from: "me", text: draft.trim(), time: currentTime };

    updateActive({
      messages: [...active.messages, newMsg],
      msg: draft.trim(),
    });

    setDraft("");
  }

  function handleQuickAction(label: string) {
    toast.info(`${label} — coming soon`);
  }

  return (
    <AppShell
      icon={<InboxIcon className="h-5 w-5 text-brand" />}
      title="Inbox"
      subtitle="Manage all your messages, comments and mentions in one place."
      actions={
        <>
          <Button variant="outline" onClick={() => toast.info("Advanced filters coming soon")}>
            <Filter className="mr-1 h-4 w-4" /> Filters
          </Button>
          <Button className="bg-gradient-brand text-white" onClick={() => toast.info("Compose coming soon")}>
            Compose ▾
          </Button>
        </>
      }
    >
      <div className="grid gap-4 xl:grid-cols-[340px_minmax(0,1fr)_300px]">
        {/* LEFT COLUMN: Threads List */}
        <SectionCard className="flex flex-col p-0">
          <div className="flex items-center justify-between border-b p-4">
            <div className="flex items-center gap-2">
              <span className="font-semibold">All Messages ▾</span>
            </div>
            <span className="text-xs text-muted-foreground">{visibleThreads.length}</span>
          </div>

          <div className="flex flex-wrap gap-2 border-b p-3">
            {FILTERS.map((f) => {
              const platform = FILTER_TO_PLATFORM[f];
              const count = platform
                ? threads.filter((t: Thread) => t.platform === platform).length
                : threads.length;
              const isActive = activeFilter === f;

              return (
                <button
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs transition-colors ${
                    isActive
                      ? "bg-brand text-white border-brand"
                      : "bg-background hover:bg-muted"
                  }`}
                >
                  {f} <span className="opacity-70">{count}</span>
                </button>
              );
            })}
          </div>

          <ul className="max-h-[70vh] overflow-y-auto">
            {visibleThreads.map((t: Thread) => (
              <li
                key={t.id}
                onClick={() => handleSelectThread(t.id)}
                className={`flex cursor-pointer gap-3 border-b border-border/50 p-3 transition-colors ${
                  t.id === active.id ? "bg-brand/5" : "hover:bg-muted/40"
                }`}
              >
                <div className="relative shrink-0">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={`https://i.pravatar.cc/80?u=inb${t.name}`} />
                    <AvatarFallback>{t.name[0]}</AvatarFallback>
                  </Avatar>
                  <PlatformIcon
                    platform={t.platform}
                    className="absolute -bottom-1 -right-1 h-4 w-4 text-[8px] ring-2 ring-card"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between text-sm">
                    <span className="truncate font-semibold">{t.name}</span>
                    <span className="text-xs text-muted-foreground">{t.time}</span>
                  </div>
                  <div className="truncate text-xs text-muted-foreground">{t.msg}</div>
                </div>
                {t.unread > 0 && (
                  <span className="mt-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[10px] font-bold text-white">
                    {t.unread}
                  </span>
                )}
              </li>
            ))}
          </ul>
          <button
            onClick={() => toast.info("No older messages to load")}
            className="border-t py-3 text-center text-xs font-medium text-brand hover:bg-muted/20"
          >
            Load more conversations ▾
          </button>
        </SectionCard>

        {/* MIDDLE COLUMN: Active Conversation */}
        <SectionCard className="flex flex-col p-0">
          <div className="flex items-center gap-3 border-b p-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src={`https://i.pravatar.cc/80?u=inb${active.name}`} />
              <AvatarFallback>{active.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 font-semibold">
                {active.name} <PlatformIcon platform={active.platform} />
              </div>
              <div className="text-xs text-muted-foreground">{active.handle} · Follows you</div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="icon"
                className={`h-8 w-8 ${active.starred ? "text-amber-500 border-amber-300" : ""}`}
                onClick={toggleStar}
              >
                <Star className={`h-3.5 w-3.5 ${active.starred ? "fill-amber-500" : ""}`} />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleQuickAction("Add Tag")}
              >
                <Tag className="h-3.5 w-3.5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => handleQuickAction("More options")}
              >
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="border-b bg-muted/30 px-4 py-2 text-xs">
            <div className="flex items-center gap-2">
              <Badge className="bg-success/15 text-success hover:bg-success/15 cursor-pointer">Open ▾</Badge>
              <Badge className="bg-warning/20 text-warning-foreground hover:bg-warning/20 cursor-pointer">Medium ▾</Badge>
              <div className="ml-auto flex items-center gap-2">
                <span className="text-muted-foreground">Assign to</span>
                <Avatar className="h-5 w-5">
                  <AvatarImage src="https://i.pravatar.cc/40?img=47" />
                </Avatar>
                <span className="font-medium cursor-pointer">You ▾</span>
              </div>
            </div>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-4 text-sm max-h-125">
            <div className="rounded-xl border p-3">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-semibold">Comment on your post</span>
                <button className="text-brand" onClick={() => toast.info("Opening post preview...")}>
                  View Post
                </button>
              </div>
              <div className="text-xs text-muted-foreground">May 14, 2025 at 11:32 AM</div>
              <div className="mt-2 flex gap-3">
                <div className="h-14 w-14 rounded-lg bg-linear-to-br from-orange to-warning" />
                <div className="flex-1 text-xs">
                  <div>Glowing skin starts here ✨</div>
                  <div className="text-muted-foreground">#SkincareEssentials #GlowWithFOAM</div>
                </div>
              </div>
            </div>

            {active.messages.map((m: Message, i: number) => (
              <div key={i} className={`flex ${m.from === "me" ? "justify-end" : "justify-start"}`}>
                {m.from === "them" && (
                  <Avatar className="h-7 w-7 mr-2">
                    <AvatarImage src={`https://i.pravatar.cc/80?u=inb${active.name}`} />
                    <AvatarFallback>{active.name[0]}</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`max-w-md rounded-2xl p-3 ${
                    m.from === "me"
                      ? "rounded-tr-none bg-brand/10"
                      : "rounded-tl-none bg-muted"
                  }`}
                >
                  {m.text}
                  <div
                    className={`mt-1 text-[10px] text-muted-foreground ${
                      m.from === "me" ? "text-right" : "text-left"
                    }`}
                  >
                    {m.time} {m.from === "me" && "✓✓"}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t p-3">
            <div className="mb-2 flex gap-4 border-b pb-2 text-xs">
              <button className="border-b-2 border-brand pb-1 font-medium text-brand">Reply</button>
              <button
                className="text-muted-foreground hover:text-foreground"
                onClick={() => toast.info("Internal notes feature coming soon")}
              >
                Internal Note
              </button>
            </div>
            <textarea
              placeholder="Type your reply..."
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              className="w-full resize-none rounded-lg border bg-background p-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand"
              rows={2}
            />
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-3 text-muted-foreground text-sm cursor-pointer">
                <span>😊</span> <span>🖼️</span> <span>GIF</span> <span>📎</span>
              </div>
              <Button size="sm" className="bg-gradient-brand text-white" onClick={handleSend}>
                <Send className="mr-1 h-3 w-3" /> Send
              </Button>
            </div>
          </div>
        </SectionCard>

        {/* RIGHT COLUMN: Contact Details & Quick Actions */}
        <aside className="space-y-4">
          <SectionCard title="Conversation Info">
            <dl className="space-y-2 text-xs">
              {[
                ["Channel", active.platform.toUpperCase()],
                ["Type", "Comment"],
                ["Status", "Open"],
                ["Assigned To", "Tiana Korsen"],
                ["Priority", "Medium"],
                ["First Message", "May 14, 11:32 AM"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </SectionCard>

          <SectionCard title="Contact Details">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={`https://i.pravatar.cc/80?u=inb${active.name}`} />
                <AvatarFallback>{active.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold">{active.name}</div>
                <div className="text-xs text-muted-foreground">{active.handle}</div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs border-t pt-3">
              {[
                ["Posts", active.posts],
                ["Followers", active.followers],
                ["Following", active.following],
              ].map(([l, v]) => (
                <div key={l}>
                  <div className="text-muted-foreground">{l}</div>
                  <div className="font-semibold">{v}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Quick Actions">
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                [Bookmark, "Save Reply", "bg-info/10 text-info"],
                [Tag, "Add Tag", "bg-warning/15 text-warning-foreground"],
                [ShoppingBag, "Create Order", "bg-orange/15 text-orange"],
                [Ban, "Block User", "bg-destructive/10 text-destructive"],
              ].map(([Icon, label, colorStyle], i) => {
                const IC = Icon as typeof Bookmark;
                return (
                  <button
                    key={i}
                    onClick={() => handleQuickAction(label as string)}
                    className={`flex flex-col items-center gap-1 rounded-xl border p-3 hover:opacity-80 transition-opacity ${colorStyle as string}`}
                  >
                    <IC className="h-4 w-4" />
                    <span className="font-medium">{label as string}</span>
                  </button>
                );
              })}
            </div>
          </SectionCard>
        </aside>
      </div>
    </AppShell>
  );
}