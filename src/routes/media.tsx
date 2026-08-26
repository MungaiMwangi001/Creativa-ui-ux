import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import {
  Image as ImageIcon,
  Plus,
  Star,
  Play,
  Upload,
  Folder,
  Link as LinkIcon,
  FolderPlus,
  Search,
  X,
  Download,
  Trash2,
  Copy,
  Share2,
  Pencil,
  Send,
  Check,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { SectionCard, PlatformIcon } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export const Route = createFileRoute("/media")({
  head: () => ({
    meta: [
      { title: "Media Library — Creativa" },
      { name: "description", content: "Store, organize, and reuse your photos, videos, and graphics." },
    ],
  }),
  component: MediaPage,
});

type MediaItem = {
  id: string;
  type: "JPG" | "PNG" | "MP4" | "GIF" | "MP3" | "PDF";
  name: string;
  size: string;
  date: string;
  grad: string;
  platform?: string;
  video?: boolean;
  dur?: string;
  fav?: boolean;
  folder: string;
};

const INITIAL_MEDIA: MediaItem[] = [
  { id: "m1", type: "JPG", name: "Skincare_Product_Shot.jpg", size: "2.4 MB", date: "May 16, 2025", grad: "from-orange to-warning", platform: "instagram", fav: true, folder: "Product Shoots" },
  { id: "m2", type: "PNG", name: "Foam_Cleanser_Studio.png", size: "1.8 MB", date: "May 16, 2025", grad: "from-info to-brand", platform: "instagram", folder: "Product Shoots" },
  { id: "m3", type: "MP4", name: "Skincare_Tutorial.mp4", size: "24.6 MB", date: "May 15, 2025", grad: "from-success to-teal", platform: "tiktok", video: true, dur: "0:15", fav: true, folder: "Reels & Shorts" },
  { id: "m4", type: "JPG", name: "Product_Still_Life.jpg", size: "3.1 MB", date: "May 15, 2025", grad: "from-pink to-brand-2", platform: "pinterest", folder: "Product Shoots" },
  { id: "m5", type: "MP4", name: "Summer_Campaign.mp4", size: "52.1 MB", date: "May 14, 2025", grad: "from-info to-brand", platform: "youtube", video: true, dur: "0:30", folder: "Campaigns" },
  { id: "m6", type: "JPG", name: "Serum_Closeup.jpg", size: "2.2 MB", date: "May 14, 2025", grad: "from-warning to-orange", platform: "instagram", folder: "Product Shoots" },
  { id: "m7", type: "PNG", name: "New_Collection_Banner.png", size: "1.6 MB", date: "May 13, 2025", grad: "from-pink to-orange", platform: "facebook", folder: "Graphics & Banners" },
  { id: "m8", type: "MP4", name: "Behind_The_Scenes.mp4", size: "68.3 MB", date: "May 13, 2025", grad: "from-foreground to-info", platform: "tiktok", video: true, dur: "0:45", folder: "Raw Footage" },
  { id: "m9", type: "PNG", name: "Glow_Naturally_Ad.png", size: "1.2 MB", date: "May 12, 2025", grad: "from-warning to-success", platform: "instagram", folder: "Campaigns" },
  { id: "m10", type: "GIF", name: "3D_Abstract_Loop.gif", size: "4.6 MB", date: "May 12, 2025", grad: "from-brand to-brand-2", folder: "Graphics & Banners" },
  { id: "m11", type: "MP3", name: "Upbeat_Background.mp3", size: "6.4 MB", date: "May 11, 2025", grad: "from-teal to-info", folder: "Raw Footage" },
  { id: "m12", type: "PDF", name: "Brand_Guidelines_2025.pdf", size: "12.8 MB", date: "May 11, 2025", grad: "from-brand-2 to-pink", folder: "Logos & Branding" },
];

const typeColors: Record<string, string> = {
  JPG: "bg-warning/80 text-black",
  PNG: "bg-info text-white",
  MP4: "bg-pink text-white",
  GIF: "bg-brand text-white",
  MP3: "bg-teal text-white",
  PDF: "bg-destructive text-white",
};

const TABS = ["All Files", "Images", "Videos", "GIFs", "Audio", "Documents", "Favorites"] as const;
type Tab = (typeof TABS)[number];

const INITIAL_FOLDERS: { name: string; count: number }[] = [
  { name: "Product Shoots", count: 124 },
  { name: "Campaigns", count: 89 },
  { name: "Reels & Shorts", count: 67 },
  { name: "Graphics & Banners", count: 45 },
  { name: "Influencer Content", count: 32 },
  { name: "Logos & Branding", count: 18 },
  { name: "Raw Footage", count: 12 },
];

const SORTS = ["Newest", "Oldest", "Name A–Z", "Size ↑", "Size ↓"] as const;
type Sort = (typeof SORTS)[number];

function parseSize(s: string): number {
  const [n, u] = s.split(" ");
  const v = parseFloat(n);
  return u === "GB" ? v * 1024 : v;
}

function MediaPage() {
  const [items, setItems] = useState<MediaItem[]>(INITIAL_MEDIA);
  const [folders, setFolders] = useState(INITIAL_FOLDERS);
  const [tab, setTab] = useState<Tab>("All Files");
  const [folder, setFolder] = useState<string>("All Folders");
  const [typeFilter, setTypeFilter] = useState<string>("All Types");
  const [sort, setSort] = useState<Sort>("Newest");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [preview, setPreview] = useState<MediaItem | null>(null);
  const [page, setPage] = useState(1);
  const perPage = 12;
  const fileInput = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    let list = items.slice();
    if (tab === "Images") list = list.filter((m) => ["JPG", "PNG"].includes(m.type));
    else if (tab === "Videos") list = list.filter((m) => m.type === "MP4");
    else if (tab === "GIFs") list = list.filter((m) => m.type === "GIF");
    else if (tab === "Audio") list = list.filter((m) => m.type === "MP3");
    else if (tab === "Documents") list = list.filter((m) => m.type === "PDF");
    else if (tab === "Favorites") list = list.filter((m) => m.fav);
    if (folder !== "All Folders") list = list.filter((m) => m.folder === folder);
    if (typeFilter !== "All Types") list = list.filter((m) => m.type === typeFilter);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((m) => m.name.toLowerCase().includes(q));
    }
    switch (sort) {
      case "Oldest": list.reverse(); break;
      case "Name A–Z": list.sort((a, b) => a.name.localeCompare(b.name)); break;
      case "Size ↑": list.sort((a, b) => parseSize(a.size) - parseSize(b.size)); break;
      case "Size ↓": list.sort((a, b) => parseSize(b.size) - parseSize(a.size)); break;
    }
    return list;
  }, [items, tab, folder, typeFilter, sort, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const pageItems = filtered.slice((page - 1) * perPage, page * perPage);

  const toggleFav = (id: string) => {
    setItems((x) => x.map((m) => (m.id === id ? { ...m, fav: !m.fav } : m)));
  };
  const toggleSelect = (id: string) => {
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };
  const clearSelection = () => setSelected([]);

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const now = new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    const grads = ["from-brand to-brand-2", "from-info to-brand", "from-pink to-orange", "from-teal to-info", "from-warning to-orange"];
    const newOnes: MediaItem[] = Array.from(files).map((f, i) => {
      const ext = (f.name.split(".").pop() || "JPG").toUpperCase();
      const t: MediaItem["type"] = (["JPG", "PNG", "MP4", "GIF", "MP3", "PDF"].includes(ext) ? ext : "JPG") as MediaItem["type"];
      return {
        id: `u${Date.now()}_${i}`,
        type: t,
        name: f.name,
        size: `${(f.size / (1024 * 1024)).toFixed(1)} MB`,
        date: now,
        grad: grads[i % grads.length],
        video: t === "MP4",
        dur: t === "MP4" ? "0:12" : undefined,
        folder: folder !== "All Folders" ? folder : "Product Shoots",
      };
    });
    setItems((x) => [...newOnes, ...x]);
    toast.success(`Uploaded ${newOnes.length} file${newOnes.length > 1 ? "s" : ""}`);
  };

  const importFromUrl = () => {
    const url = window.prompt("Paste a file URL to import:");
    if (!url) return;
    const name = url.split("/").pop() || "imported-file";
    const ext = (name.split(".").pop() || "JPG").toUpperCase();
    const t: MediaItem["type"] = (["JPG", "PNG", "MP4", "GIF", "MP3", "PDF"].includes(ext) ? ext : "JPG") as MediaItem["type"];
    setItems((x) => [
      { id: `i${Date.now()}`, type: t, name, size: "1.0 MB", date: new Date().toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }), grad: "from-info to-brand", folder: "Product Shoots" },
      ...x,
    ]);
    toast.success("Imported from URL");
  };

  const createFolder = () => {
    const name = window.prompt("Folder name:");
    if (!name) return;
    setFolders((f) => [...f, { name, count: 0 }]);
    toast.success(`Created folder “${name}”`);
  };

  const deleteSelected = () => {
    setItems((x) => x.filter((m) => !selected.includes(m.id)));
    toast.success(`Deleted ${selected.length} file${selected.length > 1 ? "s" : ""}`);
    setSelected([]);
  };

  const downloadSelected = () => {
    toast.success(`Downloading ${selected.length} file${selected.length > 1 ? "s" : ""}`);
  };

  const duplicateItem = (m: MediaItem) => {
    setItems((x) => [{ ...m, id: `d${Date.now()}`, name: m.name.replace(/(\.[^.]+)?$/, " (copy)$1") }, ...x]);
    toast.success("Duplicated");
  };

  const renameItem = (m: MediaItem) => {
    const name = window.prompt("Rename file:", m.name);
    if (!name) return;
    setItems((x) => x.map((it) => (it.id === m.id ? { ...it, name } : it)));
    toast.success("Renamed");
  };

  const deleteItem = (id: string) => {
    setItems((x) => x.filter((m) => m.id !== id));
    toast.success("Deleted");
    setPreview(null);
  };

  const cycle = <T,>(arr: readonly T[], current: T): T => arr[(arr.indexOf(current) + 1) % arr.length];

  return (
    <AppShell
      icon={<ImageIcon className="h-5 w-5 text-brand" />}
      title="Media"
      subtitle="Store, organize, and reuse your photos, videos, and graphics."
      actions={
        <Button
          className="bg-gradient-brand text-white"
          onClick={() => fileInput.current?.click()}
        >
          <Plus className="mr-1 h-4 w-4" /> Add New
        </Button>
      }
    >
      <input
        ref={fileInput}
        type="file"
        multiple
        hidden
        onChange={(e) => handleFiles(e.target.files)}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-4">
          <div className="flex flex-wrap gap-4 border-b text-sm">
            {TABS.map((t) => (
              <button
                key={t}
                onClick={() => { setTab(t); setPage(1); }}
                className={`-mb-px border-b-2 pb-3 font-medium transition ${
                  tab === t ? "border-brand text-brand" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => { setQuery(e.target.value); setPage(1); }}
                placeholder="Search media..."
                className="h-9 w-56 rounded-md border border-border bg-background pl-8 pr-3 text-sm outline-none focus:border-brand"
              />
            </div>
            <Button variant="outline" size="sm" onClick={() => setFolder((f) => cycle(["All Folders", ...folders.map((x) => x.name)], f))}>
              {folder} ▾
            </Button>
            <Button variant="outline" size="sm" onClick={() => setTypeFilter((t) => cycle(["All Types", "JPG", "PNG", "MP4", "GIF", "MP3", "PDF"], t))}>
              {typeFilter} ▾
            </Button>
            <Button variant="outline" size="sm" onClick={() => setSort((s) => cycle(SORTS, s))}>
              {sort} ▾
            </Button>
            {(query || folder !== "All Folders" || typeFilter !== "All Types" || tab !== "All Files") && (
              <Button variant="ghost" size="sm" onClick={() => { setQuery(""); setFolder("All Folders"); setTypeFilter("All Types"); setTab("All Files"); setPage(1); }}>
                <X className="mr-1 h-3 w-3" /> Clear
              </Button>
            )}
          </div>

          {selected.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-brand/30 bg-brand/5 px-3 py-2 text-sm">
              <span className="font-medium">{selected.length} selected</span>
              <div className="ml-auto flex flex-wrap gap-1.5">
                <Button size="sm" variant="outline" onClick={downloadSelected}><Download className="mr-1 h-3 w-3" /> Download</Button>
                <Button asChild size="sm" variant="outline"><Link to="/create-post"><Send className="mr-1 h-3 w-3" /> Use in post</Link></Button>
                <Button size="sm" variant="outline" onClick={() => { toast.success("Link copied"); }}><Copy className="mr-1 h-3 w-3" /> Copy link</Button>
                <Button size="sm" variant="destructive" onClick={deleteSelected}><Trash2 className="mr-1 h-3 w-3" /> Delete</Button>
                <Button size="sm" variant="ghost" onClick={clearSelection}>Clear</Button>
              </div>
            </div>
          )}

          {pageItems.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-border/60 p-12 text-center text-sm text-muted-foreground">
              No files match your filters.
            </div>
          ) : (
            <div
              className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
            >
              {pageItems.map((m) => {
                const isSelected = selected.includes(m.id);
                return (
                  <div
                    key={m.id}
                    className={`group relative overflow-hidden rounded-2xl border bg-card shadow-card transition hover:shadow-elevated ${isSelected ? "border-brand ring-2 ring-brand/30" : "border-border/60"}`}
                  >
                    <button
                      type="button"
                      onClick={() => setPreview(m)}
                      className={`relative block w-full aspect-square bg-gradient-to-br ${m.grad}`}
                    >
                      <span className={`absolute left-2 top-2 rounded-md px-1.5 py-0.5 text-[10px] font-bold ${typeColors[m.type]}`}>{m.type}</span>
                      {m.video && (
                        <>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90">
                              <Play className="h-4 w-4 fill-foreground text-foreground" />
                            </div>
                          </div>
                          <span className="absolute bottom-2 right-2 rounded-md bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">{m.dur}</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleSelect(m.id); }}
                      className={`absolute left-2 top-2 z-10 flex h-5 w-5 items-center justify-center rounded border bg-white/90 opacity-0 transition group-hover:opacity-100 ${isSelected ? "!opacity-100 border-brand bg-brand text-white" : ""}`}
                      aria-label="Select"
                    >
                      {isSelected && <Check className="h-3 w-3" />}
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); toggleFav(m.id); }}
                      className="absolute right-2 top-2 z-10 flex h-6 w-6 items-center justify-center rounded-full bg-white/90"
                      aria-label="Favorite"
                    >
                      <Star className={`h-3 w-3 ${m.fav ? "fill-warning text-warning" : "text-muted-foreground"}`} />
                    </button>
                    <div className="p-3 text-xs">
                      <div className="truncate font-medium">{m.name}</div>
                      <div className="mt-0.5 flex items-center justify-between text-muted-foreground">
                        <span>{m.date} · {m.size}</span>
                        {m.platform && <PlatformIcon platform={m.platform} className="h-4 w-4 text-[8px]" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
            <div>Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length} files</div>
            <div className="flex gap-1">
              <button className="h-7 min-w-7 rounded-md border px-2 disabled:opacity-40" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}><ChevronLeft className="h-3 w-3" /></button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 5).map((p) => (
                <button key={p} onClick={() => setPage(p)} className={`h-7 min-w-7 rounded-md px-2 ${p === page ? "bg-brand text-white" : "border"}`}>{p}</button>
              ))}
              <button className="h-7 min-w-7 rounded-md border px-2 disabled:opacity-40" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages}><ChevronRight className="h-3 w-3" /></button>
            </div>
            <div>{perPage} per page</div>
          </div>
        </div>

        <aside className="space-y-4">
          <SectionCard title="Storage Overview" action={<button className="text-xs text-brand" onClick={() => toast("68 GB of 100 GB — 32 GB left")}>See Details</button>}>
            <div className="flex items-center gap-4">
              <div className="relative h-24 w-24">
                <svg viewBox="0 0 40 40" className="h-full w-full -rotate-90">
                  <circle cx="20" cy="20" r="16" fill="none" stroke="var(--muted)" strokeWidth="5" />
                  <circle cx="20" cy="20" r="16" fill="none" stroke="var(--brand)" strokeWidth="5" strokeDasharray="68 32" strokeLinecap="round" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="text-lg font-bold">68%</div>
                </div>
              </div>
              <div className="flex-1 text-xs">
                <div className="text-muted-foreground">68 GB of 100 GB used</div>
                <ul className="mt-2 space-y-1">
                  {[["Images", "28 GB", "bg-info"], ["Videos", "32 GB", "bg-brand"], ["Others", "8 GB", "bg-muted-foreground"]].map(([l, v, c]) => (
                    <li key={l as string} className="flex justify-between"><span className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${c}`} />{l}</span><span className="font-medium">{v}</span></li>
                  ))}
                </ul>
              </div>
            </div>
            <Button asChild className="mt-4 w-full bg-gradient-to-r from-orange to-pink text-white">
              <Link to="/settings">Upgrade Storage ⚡</Link>
            </Button>
          </SectionCard>

          <SectionCard
            title="Folders"
            action={
              <button className="text-xs text-brand" onClick={createFolder}>
                <FolderPlus className="inline h-3 w-3" /> New
              </button>
            }
          >
            <ul className="space-y-1 text-sm">
              <li>
                <button
                  onClick={() => { setFolder("All Folders"); setPage(1); }}
                  className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left ${folder === "All Folders" ? "bg-brand/10 text-brand" : "hover:bg-accent"}`}
                >
                  <Folder className="h-4 w-4" />
                  <span className="flex-1 truncate">All Folders</span>
                  <span className="text-xs text-muted-foreground">{items.length}</span>
                </button>
              </li>
              {folders.map((f) => (
                <li key={f.name}>
                  <button
                    onClick={() => { setFolder(f.name); setPage(1); }}
                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left ${folder === f.name ? "bg-brand/10 text-brand" : "hover:bg-accent"}`}
                  >
                    <Folder className="h-4 w-4 text-muted-foreground" />
                    <span className="flex-1 truncate">{f.name}</span>
                    <span className="text-xs text-muted-foreground">{f.count}</span>
                  </button>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="Quick Actions">
            <div className="grid grid-cols-2 gap-2 text-xs">
              {[
                { icon: Upload, l: "Upload Files", d: "Browse or drag & drop", onClick: () => fileInput.current?.click() },
                { icon: LinkIcon, l: "Import from URL", d: "Add files from link", onClick: importFromUrl },
                { icon: FolderPlus, l: "Create Folder", d: "Organize your files", onClick: createFolder },
                { icon: ImageIcon, l: "Media from Post", d: "Add from published", onClick: () => toast("Coming soon") },
              ].map((q) => (
                <button key={q.l} onClick={q.onClick} className="rounded-xl border border-border/60 p-3 text-left hover:bg-accent">
                  <q.icon className="mb-1 h-4 w-4 text-brand" />
                  <div className="font-medium">{q.l}</div>
                  <div className="text-[10px] text-muted-foreground">{q.d}</div>
                </button>
              ))}
            </div>
          </SectionCard>
        </aside>
      </div>

      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setPreview(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-2xl bg-card shadow-elevated"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreview(null)}
              className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-foreground shadow"
            >
              <X className="h-4 w-4" />
            </button>
            <div className={`relative aspect-video bg-gradient-to-br ${preview.grad} flex items-center justify-center`}>
              <span className={`absolute left-3 top-3 rounded-md px-2 py-0.5 text-xs font-bold ${typeColors[preview.type]}`}>{preview.type}</span>
              {preview.video && (
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90">
                  <Play className="h-6 w-6 fill-foreground text-foreground" />
                </div>
              )}
            </div>
            <div className="space-y-3 p-5">
              <div>
                <div className="font-display text-lg font-semibold">{preview.name}</div>
                <div className="text-xs text-muted-foreground">{preview.folder} · {preview.date} · {preview.size}</div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button asChild className="bg-gradient-brand text-white"><Link to="/create-post"><Send className="mr-1 h-4 w-4" /> Use in post</Link></Button>
                <Button variant="outline" onClick={() => { toggleFav(preview.id); setPreview({ ...preview, fav: !preview.fav }); }}>
                  <Star className={`mr-1 h-4 w-4 ${preview.fav ? "fill-warning text-warning" : ""}`} />
                  {preview.fav ? "Favorited" : "Favorite"}
                </Button>
                <Button variant="outline" onClick={() => toast.success("Downloading…")}><Download className="mr-1 h-4 w-4" /> Download</Button>
                <Button variant="outline" onClick={() => { navigator.clipboard?.writeText(preview.name); toast.success("Link copied"); }}><Share2 className="mr-1 h-4 w-4" /> Share</Button>
                <Button variant="outline" onClick={() => renameItem(preview)}><Pencil className="mr-1 h-4 w-4" /> Rename</Button>
                <Button variant="outline" onClick={() => { duplicateItem(preview); setPreview(null); }}><Copy className="mr-1 h-4 w-4" /> Duplicate</Button>
                <Button variant="destructive" onClick={() => deleteItem(preview.id)}><Trash2 className="mr-1 h-4 w-4" /> Delete</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
