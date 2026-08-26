import { useRef, useState } from "react";
import {useLocalStorage} from "@/hooks/local-storage";
import { createFileRoute } from "@tanstack/react-router";
import {
  MessageSquare, Filter, Send, Smile, Image as ImageIcon, Paperclip,
  ExternalLink, MoreHorizontal, Plus, X, Search,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionCard, PlatformIcon } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle,
} from "@/components/ui/dialog";

export const Route = createFileRoute("/conversations")({
  head: () => ({
    meta: [
      { title: "Conversations — Creativa" },
      { name: "description", content: "Manage messages, comments and mentions from all your social platforms." },
    ],
  }),
  component: ConversationsPage,
});

type Message = { from: "them" | "me"; text: string; time: string };
type Note = { text: string; date: string; author: string };

type Convo = {
  id: number; name: string; handle: string; msgPreview: string; time: string;
  unread: number; platform: string;
  location: string; followers: string; following: string; engagement: string;
  customer: string; lastActive: string;
  channel: string; type: string; status: string; priority: string; assignedTo: string;
  notes: Note[]; messages: Message[];
};

const initialConvos: Convo[] = [
  { id: 1, name: "Sarah Johnson", handle: "@sarah.johnson", msgPreview: "Love this new collection! 😍 When will it be available?", time: "2m", unread: 1, platform: "instagram", location: "New York, USA", followers: "12.4K", following: "980", engagement: "8.6%", customer: "Subscribed", lastActive: "Active now", channel: "Instagram", type: "Comment", status: "Open", priority: "Medium", assignedTo: "Tiana Korsen", notes: [{ text: "Interested in new collection launch. Send early access when available.", date: "May 14, 2025", author: "Tiana Korsen" }], messages: [
    { from: "them", text: "Love this new collection! 😍 When will it be available?", time: "11:32 AM" },
    { from: "me", text: "Hi Sarah! 👋 Thank you so much! The collection will be available this Friday, May 17 at 10AM EST. Stay tuned! 💙", time: "11:35 AM" },
    { from: "them", text: "Amazing! Can't wait 🎉", time: "11:36 AM" },
  ] },
  { id: 2, name: "Mike Brown", handle: "@mike.brown", msgPreview: "Do you ship internationally? I'm from Canada.", time: "15m", unread: 2, platform: "tiktok", location: "Toronto, Canada", followers: "3.1K", following: "212", engagement: "5.2%", customer: "Prospect", lastActive: "15m ago", channel: "TikTok", type: "DM", status: "Open", priority: "High", assignedTo: "Unassigned", notes: [], messages: [{ from: "them", text: "Do you ship internationally? I'm from Canada.", time: "9:10 AM" }] },
  { id: 3, name: "Priya Sharma", handle: "@priya.sharma", msgPreview: "Can't wait to try this! Looks amazing ✨", time: "1h", unread: 0, platform: "facebook", location: "Mumbai, India", followers: "8.7K", following: "540", engagement: "6.9%", customer: "Follower", lastActive: "1h ago", channel: "Facebook", type: "Comment", status: "Open", priority: "Low", assignedTo: "Tiana Korsen", notes: [], messages: [{ from: "them", text: "Can't wait to try this! Looks amazing ✨", time: "8:02 AM" }] },
  { id: 4, name: "James Wilson", handle: "@james.wilson", msgPreview: "What camera do you use for your videos?", time: "2h", unread: 0, platform: "x", location: "London, UK", followers: "1.9K", following: "310", engagement: "4.1%", customer: "Follower", lastActive: "2h ago", channel: "X", type: "Mention", status: "Open", priority: "Low", assignedTo: "Unassigned", notes: [], messages: [{ from: "them", text: "What camera do you use for your videos?", time: "7:45 AM" }] },
  { id: 5, name: "Emily Davis", handle: "@emily.davis", msgPreview: "Great tutorial! Super helpful 👍", time: "3h", unread: 0, platform: "youtube", location: "Austin, USA", followers: "5.4K", following: "150", engagement: "7.3%", customer: "Subscriber", lastActive: "3h ago", channel: "YouTube", type: "Comment", status: "Closed", priority: "Low", assignedTo: "Tiana Korsen", notes: [], messages: [{ from: "them", text: "Great tutorial! Super helpful 👍", time: "6:30 AM" }] },
  { id: 6, name: "Linda Martinez", handle: "@linda.martinez", msgPreview: "Thanks for the tips! My skin has never looked better.", time: "5h", unread: 0, platform: "instagram", location: "Miami, USA", followers: "2.3K", following: "95", engagement: "9.1%", customer: "Subscribed", lastActive: "5h ago", channel: "Instagram", type: "DM", status: "Closed", priority: "Low", assignedTo: "Tiana Korsen", notes: [], messages: [{ from: "them", text: "Thanks for the tips! My skin has never looked better.", time: "4:15 AM" }] },
  { id: 7, name: "Robert Taylor", handle: "@robert.taylor", msgPreview: "Is the 10% off still available?", time: "1d", unread: 0, platform: "facebook", location: "Chicago, USA", followers: "980", following: "60", engagement: "3.4%", customer: "Prospect", lastActive: "1d ago", channel: "Facebook", type: "DM", status: "Open", priority: "Medium", assignedTo: "Unassigned", notes: [], messages: [{ from: "them", text: "Is the 10% off still available?", time: "Yesterday" }] },
  { id: 8, name: "Olivia Green", handle: "@olivia.green", msgPreview: "Just placed my order! 🎉", time: "1d", unread: 0, platform: "tiktok", location: "Seattle, USA", followers: "4.6K", following: "210", engagement: "8.0%", customer: "Subscribed", lastActive: "1d ago", channel: "TikTok", type: "Review", status: "Closed", priority: "Low", assignedTo: "Tiana Korsen", notes: [], messages: [{ from: "them", text: "Just placed my order! 🎉", time: "Yesterday" }] },
];

const TABS = ["All", "Unread", "Comments", "DMs", "Mentions", "Reviews"] as const;
type Tab = (typeof TABS)[number];
const PLATFORMS = ["instagram", "tiktok", "facebook", "x", "youtube"] as const;
const TEAM = ["Tiana Korsen", "Alex Kim", "Jordan Lee", "Unassigned"];
const EMOJIS = ["😀", "😂", "😍", "👍", "🎉", "🙏", "🔥", "💙", "✨", "😢"];

function ConversationsPage() {
  const [convos, setConvos] = useLocalStorage<Convo[]>("conversations", initialConvos);
  const [activeId, setActiveId] = useState<number>(initialConvos[0].id);
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const [platformFilter, setPlatformFilter] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const [draft, setDraft] = useState("");
  const [replyMode, setReplyMode] = useState<"reply" | "note">("reply");
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [newNote, setNewNote] = useState("");

  const imageInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const active = convos.find((c) => c.id === activeId) ?? convos[0];

  // --- filtering pipeline: tab -> platform -> search -----------------------
  const filteredConvos = convos
    .filter((c) => {
      if (activeTab === "Unread") return c.unread > 0;
      if (activeTab === "Comments") return c.type === "Comment";
      if (activeTab === "DMs") return c.type === "DM";
      if (activeTab === "Mentions") return c.type === "Mention";
      if (activeTab === "Reviews") return c.type === "Review";
      return true;
    })
    .filter((c) => platformFilter.length === 0 || platformFilter.includes(c.platform))
    .filter((c) => {
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.msgPreview.toLowerCase().includes(q);
    });

  const tabCounts: Record<Tab, number> = {
    All: convos.length,
    Unread: convos.filter((c) => c.unread > 0).length,
    Comments: convos.filter((c) => c.type === "Comment").length,
    DMs: convos.filter((c) => c.type === "DM").length,
    Mentions: convos.filter((c) => c.type === "Mention").length,
    Reviews: convos.filter((c) => c.type === "Review").length,
  };

  function updateActive(patch: Partial<Convo>) {
    setConvos((prev) => prev.map((c) => (c.id === active.id ? { ...c, ...patch } : c)));
  }

  function handleSelectConvo(id: number) {
    setActiveId(id);
    setConvos((prev) => prev.map((c) => (c.id === id ? { ...c, unread: 0 } : c)));
  }

  function handleSend() {
    const text = attachedFile ? `${draft} 📎 ${attachedFile}`.trim() : draft.trim();
    if (!text) return;

    if (replyMode === "reply") {
      updateActive({ messages: [...active.messages, { from: "me", text, time: "Just now" }] });
    } else {
      updateActive({ notes: [...active.notes, { text, date: "Today", author: "Tiana Korsen" }] });
    }
    setDraft("");
    setAttachedFile(null);
  }

  function handleMarkAllRead() {
    setConvos((prev) => prev.map((c) => ({ ...c, unread: 0 })));
  }

  function togglePlatformFilter(p: string) {
    setPlatformFilter((prev) => (prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p]));
  }

  function handleAddNote() {
    if (!newNote.trim()) return;
    updateActive({ notes: [...active.notes, { text: newNote, date: "Today", author: "Tiana Korsen" }] });
    setNewNote("");
  }

  function handleDeleteNote(index: number) {
    updateActive({ notes: active.notes.filter((_, i) => i !== index) });
  }

  return (
    <AppShell
      icon={<MessageSquare className="h-5 w-5 text-brand" />}
      title="Conversations"
      subtitle="Manage messages, comments and mentions from all your platforms."
      actions={
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">
              <Filter className="mr-1 h-4 w-4" /> Filters
              {platformFilter.length > 0 && <Badge className="ml-1 h-4 px-1 text-[10px]">{platformFilter.length}</Badge>}
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-56">
            <div className="mb-2 text-xs font-semibold text-muted-foreground">Filter by platform</div>
            <div className="space-y-1.5">
              {PLATFORMS.map((p) => (
                <label key={p} className="flex cursor-pointer items-center gap-2 text-sm capitalize">
                  <input
                    type="checkbox"
                    checked={platformFilter.includes(p)}
                    onChange={() => togglePlatformFilter(p)}
                  />
                  <PlatformIcon platform={p} className="h-4 w-4 text-[8px]" /> {p}
                </label>
              ))}
            </div>
            {platformFilter.length > 0 && (
              <button className="mt-3 text-xs text-brand" onClick={() => setPlatformFilter([])}>
                Clear filters
              </button>
            )}
          </PopoverContent>
        </Popover>
      }
    >
      <div className="mb-4 flex flex-wrap items-center gap-4 border-b text-sm">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`-mb-px flex items-center gap-1.5 border-b-2 pb-3 font-medium ${
              activeTab === t ? "border-brand text-brand" : "border-transparent text-muted-foreground"
            }`}
          >
            {t} <Badge variant="secondary" className="text-[10px]">{tabCounts[t]}</Badge>
          </button>
        ))}
        <div className="ml-auto flex gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">Assign ▾</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {TEAM.map((person) => (
                <DropdownMenuItem key={person} onClick={() => updateActive({ assignedTo: person })}>
                  {person}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button variant="outline" size="sm" onClick={handleMarkAllRead}>Mark all as read</Button>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[320px_minmax(0,1fr)_300px]">
        <SectionCard className="p-0 overflow-hidden">
          <div className="relative border-b p-3">
            <Search className="pointer-events-none absolute left-6 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search messages..."
              className="h-9 w-full rounded-lg border bg-background pl-9 pr-3 text-sm"
            />
          </div>
          <ul className="max-h-[70vh] overflow-y-auto">
            {filteredConvos.length === 0 && (
              <li className="p-6 text-center text-sm text-muted-foreground">No conversations match.</li>
            )}
            {filteredConvos.map((c) => (
              <li
                key={c.id}
                onClick={() => handleSelectConvo(c.id)}
                className={`flex cursor-pointer gap-3 border-b border-border/50 p-3 hover:bg-accent/40 ${
                  c.id === active.id ? "bg-brand/5" : ""
                }`}
              >
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={`https://i.pravatar.cc/80?u=${c.name}`} />
                    <AvatarFallback>{c.name[0]}</AvatarFallback>
                  </Avatar>
                  <PlatformIcon platform={c.platform} className="absolute -bottom-1 -right-1 h-4 w-4 text-[8px] ring-2 ring-card" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between text-sm">
                    <span className="truncate font-semibold">{c.name}</span>
                    <span className="text-xs text-muted-foreground">{c.time}</span>
                  </div>
                  <div className="truncate text-xs text-muted-foreground">{c.msgPreview}</div>
                </div>
                {c.unread > 0 && (
                  <span className="mt-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand px-1.5 text-[10px] font-bold text-white">
                    {c.unread}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </SectionCard>

        <SectionCard className="flex flex-col p-0">
          <div className="flex items-center gap-3 border-b p-4">
            <Avatar className="h-10 w-10">
              <AvatarImage src={`https://i.pravatar.cc/80?u=${active.name}`} />
              <AvatarFallback>{active.name[0]}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2 font-semibold">
                {active.name} <PlatformIcon platform={active.platform} />
              </div>
              <div className="text-xs text-muted-foreground">{active.handle} · Follower</div>
              <Badge className="mt-1 bg-success/15 text-success hover:bg-success/15">{active.lastActive}</Badge>
            </div>
            <Button variant="outline" size="sm" onClick={() => setProfileOpen(true)}>
              <ExternalLink className="mr-1 h-3 w-3" /> View Profile
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon"><MoreHorizontal className="h-4 w-4" /></Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => updateActive({ status: "Closed" })}>Mark as Closed</DropdownMenuItem>
                <DropdownMenuItem onClick={() => updateActive({ status: "Open" })}>Reopen</DropdownMenuItem>
                <DropdownMenuItem onClick={() => updateActive({ priority: "High" })}>Set Priority: High</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-4">
            {active.messages.map((m, i) =>
              m.from === "them" ? (
                <div key={i} className="flex gap-2">
                  <Avatar className="h-7 w-7">
                    <AvatarImage src={`https://i.pravatar.cc/60?u=${active.name}`} />
                    <AvatarFallback>{active.name[0]}</AvatarFallback>
                  </Avatar>
                  <div className="max-w-md rounded-2xl rounded-tl-none bg-muted p-3 text-sm">
                    {m.text}
                    <div className="mt-1 text-[10px] text-muted-foreground">{m.time}</div>
                  </div>
                </div>
              ) : (
                <div key={i} className="flex justify-end gap-2">
                  <div className="max-w-md rounded-2xl rounded-tr-none bg-brand/10 p-3 text-sm">
                    {m.text}
                    <div className="mt-1 text-right text-[10px] text-muted-foreground">{m.time} ✓✓</div>
                  </div>
                  <div className="h-7 w-7 rounded-full bg-gradient-brand" />
                </div>
              )
            )}
          </div>

          <div className="border-t p-3">
            <div className="mb-2 flex gap-4 border-b pb-2 text-xs">
              <button
                onClick={() => setReplyMode("reply")}
                className={`pb-1 font-medium ${replyMode === "reply" ? "border-b-2 border-brand text-brand" : "text-muted-foreground"}`}
              >
                Reply
              </button>
              <button
                onClick={() => setReplyMode("note")}
                className={`pb-1 font-medium ${replyMode === "note" ? "border-b-2 border-brand text-brand" : "text-muted-foreground"}`}
              >
                Internal Note
              </button>
            </div>

            {attachedFile && (
              <div className="mb-2 flex w-fit items-center gap-2 rounded-full bg-muted px-3 py-1 text-xs">
                📎 {attachedFile}
                <button onClick={() => setAttachedFile(null)}><X className="h-3 w-3" /></button>
              </div>
            )}

            <div className="flex items-end gap-2">
              <textarea
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={replyMode === "reply" ? "Type your reply..." : "Add an internal note (only your team sees this)..."}
                className="flex-1 resize-none rounded-lg border bg-background p-2 text-sm"
                rows={2}
              />
            </div>

            <div className="mt-2 flex items-center gap-3 text-muted-foreground">
              <Popover>
                <PopoverTrigger asChild>
                  <button className="hover:text-foreground"><Smile className="h-4 w-4" /></button>
                </PopoverTrigger>
                <PopoverContent className="w-56 p-2">
                  <div className="grid grid-cols-5 gap-1 text-lg">
                    {EMOJIS.map((e) => (
                      <button key={e} className="rounded p-1 hover:bg-accent" onClick={() => setDraft((d) => d + e)}>
                        {e}
                      </button>
                    ))}
                  </div>
                </PopoverContent>
              </Popover>

              <button className="hover:text-foreground" onClick={() => imageInputRef.current?.click()}>
                <ImageIcon className="h-4 w-4" />
              </button>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && setAttachedFile(e.target.files[0].name)}
              />

              <button className="hover:text-foreground" onClick={() => fileInputRef.current?.click()}>
                <Paperclip className="h-4 w-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && setAttachedFile(e.target.files[0].name)}
              />

              <div className="ml-auto flex items-center gap-2">
                <Button size="sm" className="bg-gradient-brand text-white" onClick={handleSend}>
                  <Send className="mr-1 h-3 w-3" /> {replyMode === "reply" ? "Send" : "Add Note"}
                </Button>
              </div>
            </div>
          </div>
        </SectionCard>

        <aside className="space-y-4">
          <SectionCard title="Contact Details">
            <div className="flex items-center gap-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={`https://i.pravatar.cc/80?u=${active.name}`} />
                <AvatarFallback>{active.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <div className="font-semibold">{active.name}</div>
                <div className="text-xs text-muted-foreground">{active.handle}</div>
              </div>
            </div>
            <dl className="mt-4 space-y-2 text-xs">
              {[
                ["Location", active.location], ["Followers", active.followers], ["Following", active.following],
                ["Engagement", active.engagement], ["Customer", active.customer], ["Last Active", active.lastActive],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </SectionCard>

          <SectionCard title="Conversation Info">
            <dl className="space-y-2 text-xs">
              {[
                ["Channel", active.channel], ["Type", active.type], ["Status", active.status],
                ["Priority", active.priority], ["Assigned To", active.assignedTo],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </SectionCard>

          <SectionCard
            title="Notes"
            action={
              <button className="text-brand" onClick={() => document.getElementById("new-note-input")?.focus()}>
                <Plus className="h-3 w-3" />
              </button>
            }
          >
            <div className="mb-2 flex gap-2">
              <input
                id="new-note-input"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleAddNote()}
                placeholder="Add a note..."
                className="h-8 flex-1 rounded-lg border bg-background px-2 text-xs"
              />
              <Button size="sm" className="h-8" onClick={handleAddNote}>Add</Button>
            </div>
            {active.notes.length === 0 ? (
              <div className="text-xs text-muted-foreground">No notes yet.</div>
            ) : (
              <div className="space-y-2">
                {active.notes.map((n, i) => (
                  <div key={i} className="relative rounded-lg bg-warning/10 p-3 pr-6 text-xs">
                    <button
                      className="absolute right-1.5 top-1.5 text-muted-foreground hover:text-destructive"
                      onClick={() => handleDeleteNote(i)}
                    >
                      <X className="h-3 w-3" />
                    </button>
                    {n.text}
                    <div className="mt-2 text-muted-foreground">{n.date} · {n.author}</div>
                  </div>
                ))}
              </div>
            )}
          </SectionCard>
        </aside>
      </div>

      <Dialog open={profileOpen} onOpenChange={setProfileOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{active.name}'s Profile</DialogTitle>
          </DialogHeader>
          <div className="flex items-center gap-3">
            <Avatar className="h-16 w-16">
              <AvatarImage src={`https://i.pravatar.cc/120?u=${active.name}`} />
              <AvatarFallback>{active.name[0]}</AvatarFallback>
            </Avatar>
            <div>
              <div className="font-semibold">{active.name}</div>
              <div className="text-sm text-muted-foreground">{active.handle}</div>
              <Badge className="mt-1 bg-success/15 text-success hover:bg-success/15">{active.lastActive}</Badge>
            </div>
          </div>
          <dl className="mt-2 grid grid-cols-2 gap-y-2 text-sm">
            {[
              ["Location", active.location], ["Followers", active.followers], ["Following", active.following],
              ["Engagement", active.engagement], ["Customer type", active.customer], ["Assigned To", active.assignedTo],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs text-muted-foreground">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </DialogContent>
      </Dialog>
    </AppShell>
  );
}