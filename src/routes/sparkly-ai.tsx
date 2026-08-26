import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Sparkles,
  Copy,
  Check,
  RotateCw,
  Zap,
  Wand2,
  Calendar,
  MessageSquare,
  Flame,
  ThumbsUp,
  Image as ImageIcon,
  Hash,
  Sliders,
  TrendingUp,
  Clock,
  Send,
  X,
  Share2,
} from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { SectionCard, PlatformIcon } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/sparkly-ai")({
  head: () => ({
    meta: [
      { title: "Sparkly AI Assistant — Creativa" },
      { name: "description", content: "AI-powered social media post generator and direct schedule creator." },
    ],
  }),
  component: SparklyAIPage,
});

interface GeneratedOutput {
  id: string;
  platform: "instagram" | "twitter" | "linkedin" | "facebook";
  content: string;
  hashtags: string[];
  suggestedMedia: string;
  scheduledTime?: string;
  isScheduled?: boolean;
}

const quickPrompts = [
  { label: "🚀 Product Launch Announcement", prompt: "Write an exciting launch post for our new analytics dashboard feature." },
  { label: "💡 Weekly Tips & Value Post", prompt: "Share 3 actionable social media growth tips for content creators." },
  { label: "🔥 Promotional Offer", prompt: "Draft a high-converting post offering a 20% summer discount code." },
  { label: "🎉 Milestone Celebration", prompt: "Write a humble brag celebrating reaching 10k community members." },
];

export function SparklyAIPage() {
  const [prompt, setPrompt] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<"instagram" | "twitter" | "linkedin" | "facebook">("instagram");
  const [selectedTone, setSelectedTone] = useState("Engaging & Witty");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Scheduling Modal State
  const [schedulingItem, setSchedulingItem] = useState<GeneratedOutput | null>(null);
  const [scheduledDate, setScheduledDate] = useState("2026-08-03");
  const [scheduledTime, setScheduledTime] = useState("18:45");
  const [selectedChannels, setSelectedChannels] = useState<string[]>(["instagram"]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [results, setResults] = useState<GeneratedOutput[]>([
    {
      id: "1",
      platform: "instagram",
      content:
        "Stop scrolling! 🛑 Want to turn your social engagement into actual revenue? Here are 3 subtle tweaks to your bio link that double your CTR instantly 👇\n\n1. Use direct benefit language instead of brand names.\n2. Add a clear social proof badge.\n3. Keep the choice under 3 links max.",
      hashtags: ["#SocialMediaTips", "#CreatorEconomy", "#GrowthHacking", "#CreativaAI"],
      suggestedMedia: "A crisp carousel image featuring a before-and-after conversion metric chart.",
    },
  ]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleGenerate = () => {
    if (!prompt.trim()) return;

    setIsGenerating(true);
    setTimeout(() => {
      const newResult: GeneratedOutput = {
        id: Date.now().toString(),
        platform: selectedPlatform,
        content: `✨ ${prompt}\n\nHere is your custom tailored draft for ${selectedPlatform.toUpperCase()} written in a ${selectedTone} tone:\n\n"Consistency isn't about working harder—it's about automating smart systems. Elevate your presence today with AI-driven content scheduling!"`,
        hashtags: ["#CreativaAI", "#ContentStrategy", `#${selectedPlatform}Growth`],
        suggestedMedia: "A vibrant 3D graphic with sleek gradient accents showcasing your workflow.",
      };

      setResults([newResult, ...results]);
      setIsGenerating(false);
    }, 1200);
  };

  const copyToClipboard = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleConfirmSchedule = () => {
    if (!schedulingItem) return;

    const formattedTime = `${scheduledDate} at ${scheduledTime}`;
    setResults(
      results.map((res) =>
        res.id === schedulingItem.id
          ? { ...res, isScheduled: true, scheduledTime: formattedTime }
          : res
      )
    );

    showToast(`Post scheduled for ${formattedTime} across selected channels!`);
    setSchedulingItem(null);
  };

  const toggleChannel = (channel: string) => {
    if (selectedChannels.includes(channel)) {
      if (selectedChannels.length > 1) {
        setSelectedChannels(selectedChannels.filter((c) => c !== channel));
      }
    } else {
      setSelectedChannels([...selectedChannels, channel]);
    }
  };

  return (
    <AppShell
      icon={<Sparkles className="h-5 w-5 text-brand animate-pulse" />}
      title="Sparkly AI Studio"
      subtitle="Generate high-converting captions, posts, and creative hooks powered by custom fine-tuned models."
      actions={
        <Badge variant="outline" className="gap-1.5 py-1 px-3 border-brand/40 bg-brand/5 text-brand">
          <Zap className="h-3.5 w-3.5 fill-brand text-brand" />
          <span>4,250 / 5,000 Credits Remaining</span>
        </Badge>
      }
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg bg-foreground p-3 text-xs text-background shadow-lg transition-all animate-in fade-in slide-in-from-bottom-3">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* Main Generator Studio */}
        <div className="space-y-6">
          {/* Prompt Box Section */}
          <SectionCard>
            <div className="flex items-center justify-between border-b pb-3 mb-4">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <Wand2 className="h-4 w-4 text-brand" />
                <span>Describe what you want to post</span>
              </div>

              {/* Tone Selection */}
              <div className="flex items-center gap-2 text-xs">
                <Sliders className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="text-muted-foreground hidden sm:inline">Tone:</span>
                <select
                  value={selectedTone}
                  onChange={(e) => setSelectedTone(e.target.value)}
                  className="rounded-md border bg-background px-2 py-1 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-brand"
                >
                  <option>Engaging & Witty</option>
                  <option>Professional & Authoritative</option>
                  <option>Friendly & Conversational</option>
                  <option>Hype & High Energy</option>
                  <option>Minimalist & Direct</option>
                </select>
              </div>
            </div>

            {/* Target Platform Selector */}
            <div className="mb-4">
              <label className="text-xs font-medium text-muted-foreground mb-2 block">
                Target Platform:
              </label>
              <div className="flex flex-wrap gap-2">
                {(["instagram", "twitter", "linkedin", "facebook"] as const).map((platform) => (
                  <button
                    key={platform}
                    onClick={() => {
                      setSelectedPlatform(platform);
                      setSelectedChannels([platform]);
                    }}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                      selectedPlatform === platform
                        ? "border-brand bg-brand/10 text-brand font-semibold shadow-sm"
                        : "border-border bg-card text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <PlatformIcon platform={platform} />
                    <span className="capitalize">{platform}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Textarea Prompt Input */}
            <div className="relative">
              <Textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="E.g., Write a catchy carousel caption introducing our new product update with 3 bullet points and a call to action..."
                className="min-h-27.5 resize-none pr-12 text-sm leading-relaxed"
              />
              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                className="absolute bottom-3 right-3 bg-brand text-brand-foreground hover:bg-brand/90 gap-2 shadow-md"
                size="sm"
              >
                {isGenerating ? (
                  <>
                    <RotateCw className="h-4 w-4 animate-spin" />
                    <span>Sparking...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>Generate</span>
                  </>
                )}
              </Button>
            </div>

            {/* Quick Prompt Chips */}
            <div className="mt-4 pt-3 border-t">
              <div className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Quick Inspiration Starters:
              </div>
              <div className="flex flex-wrap gap-2">
                {quickPrompts.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setPrompt(item.prompt)}
                    className="rounded-full border bg-muted/40 px-3 py-1 text-xs text-muted-foreground transition-all hover:border-brand/40 hover:bg-brand/5 hover:text-brand"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </SectionCard>

          {/* Generated Output Stream */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold flex items-center gap-2">
                <Flame className="h-4 w-4 text-amber-500" /> Generated Content ({results.length})
              </h3>
            </div>

            {results.map((res) => (
              <SectionCard key={res.id}>
                <div className="flex items-center justify-between border-b pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <PlatformIcon platform={res.platform} />
                    <span className="text-xs font-semibold capitalize">{res.platform} Draft</span>
                    <Badge variant="secondary" className="text-[10px] uppercase font-bold">
                      {selectedTone}
                    </Badge>
                    {res.isScheduled && (
                      <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 text-[10px] gap-1">
                        <Clock className="h-3 w-3" /> Scheduled for {res.scheduledTime}
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(res.id, `${res.content}\n\n${res.hashtags.join(" ")}`)}
                      className="h-8 gap-1.5 text-xs"
                    >
                      {copiedId === res.id ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" /> Copy
                        </>
                      )}
                    </Button>

                    <Button
                      size="sm"
                      onClick={() => setSchedulingItem(res)}
                      className={`h-8 gap-1.5 text-xs ${
                        res.isScheduled
                          ? "bg-muted text-muted-foreground hover:bg-muted"
                          : "bg-brand text-brand-foreground hover:bg-brand/90"
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5" />
                      {res.isScheduled ? "Reschedule" : "Schedule to Calendar"}
                    </Button>
                  </div>
                </div>

                {/* Body Content */}
                <div className="whitespace-pre-wrap text-sm leading-relaxed text-foreground bg-muted/20 p-3.5 rounded-lg border font-sans">
                  {res.content}
                </div>

                {/* Hashtags */}
                <div className="mt-3 flex items-center gap-1.5 flex-wrap text-xs text-brand font-medium">
                  <Hash className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  {res.hashtags.map((tag) => (
                    <span key={tag} className="hover:underline cursor-pointer">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Visual Recommendation Box */}
                <div className="mt-3 flex items-start gap-2.5 rounded-md bg-amber-500/10 p-2.5 text-xs text-amber-800 dark:text-amber-300 border border-amber-500/20">
                  <ImageIcon className="h-4 w-4 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold">Suggested Visual:</span> {res.suggestedMedia}
                  </div>
                </div>
              </SectionCard>
            ))}
          </div>
        </div>

        {/* Sidebar Assistant Widgets */}
        <aside className="space-y-4">
         
        <SectionCard 
          title={
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-brand" />
              <span>Sparkly Insights</span>
            </div>
                }
             >
          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-muted-foreground">Optimal Slot Today</span>
              <button
                onClick={() => {
                  if (results.length > 0) {
                    setScheduledTime("18:45");
                    setSchedulingItem(results[0]);
                  }
                }}
                className="font-bold text-brand hover:underline"
              >
                6:45 PM EST
              </button>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-muted-foreground">Top Performing Tag</span>
              <span className="font-bold text-brand">#CreatorEconomy</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Predicted Engagement</span>
              <span className="font-bold text-emerald-500">+34% vs avg</span>
            </div>
            </div>
          </SectionCard>

          <SectionCard title="Quick AI Tools">
            <div className="grid gap-2">
              {[
                { title: "Fix Grammar & Tone", desc: "Polish existing draft text", icon: MessageSquare },
                { title: "Generate Hashtags", desc: "Find trending niche tags", icon: Hash },
                { title: "Viral Hook Generator", desc: "Craft punchy first lines", icon: Flame },
                { title: "Repurpose Content", desc: "Convert blog link to Twitter thread", icon: Share2 },
              ].map((tool) => {
                const ToolIcon = tool.icon;
                return (
                  <button
                    key={tool.title}
                    onClick={() => setPrompt(`Apply ${tool.title.toLowerCase()} to my draft...`)}
                    className="flex items-center gap-3 rounded-lg border p-2.5 text-left transition-all hover:bg-muted/60 hover:border-brand/40"
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                      <ToolIcon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-xs">{tool.title}</div>
                      <div className="text-[10px] text-muted-foreground">{tool.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard>
            <div className="text-center space-y-2">
              <Sparkles className="h-6 w-6 text-brand mx-auto" />
              <div className="text-xs font-semibold">How satisfied are you with Sparkly AI?</div>
              <p className="text-[11px] text-muted-foreground">Help fine-tune your brand tone memory.</p>
              <div className="flex justify-center gap-2 pt-1">
                <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                  <ThumbsUp className="h-3 w-3 text-emerald-500" /> Great
                </Button>
                <Button variant="outline" size="sm" className="h-7 text-xs">
                  Needs Tuning
                </Button>
              </div>
            </div>
          </SectionCard>
        </aside>
      </div>

      {/* Schedule to Calendar Modal */}
      {schedulingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-lg rounded-xl border bg-card p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2 font-bold text-base">
                <Calendar className="h-5 w-5 text-brand" />
                <span>Schedule to Calendar</span>
              </div>
              <button
                onClick={() => setSchedulingItem(null)}
                className="rounded-lg p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Selected Channels */}
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-2 block">
                Publishing Channels:
              </label>
              <div className="flex flex-wrap gap-2">
                {(["instagram", "twitter", "linkedin", "facebook"] as const).map((platform) => (
                  <button
                    key={platform}
                    onClick={() => toggleChannel(platform)}
                    className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all ${
                      selectedChannels.includes(platform)
                        ? "border-brand bg-brand/10 text-brand font-semibold"
                        : "border-border bg-background text-muted-foreground opacity-60"
                    }`}
                  >
                    <PlatformIcon platform={platform} />
                    <span className="capitalize">{platform}</span>
                    {selectedChannels.includes(platform) && <Check className="h-3 w-3 ml-1 text-brand" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Date and Time Picker */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Publish Date:
                </label>
                <input
                  type="date"
                  value={scheduledDate}
                  onChange={(e) => setScheduledDate(e.target.value)}
                  className="w-full rounded-md border bg-background px-3 py-2 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                  Publish Time:
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="time"
                    value={scheduledTime}
                    onChange={(e) => setScheduledTime(e.target.value)}
                    className="w-full rounded-md border bg-background px-3 py-2 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                  <button
                    onClick={() => setScheduledTime("18:45")}
                    className="shrink-0 text-[10px] font-semibold text-brand hover:underline"
                    title="Apply recommended peak time"
                  >
                    Peak (18:45)
                  </button>
                </div>
              </div>
            </div>

            {/* Post Preview Box */}
            <div>
              <label className="text-xs font-semibold text-muted-foreground mb-1 block">
                Content Preview:
              </label>
              <div className="max-h-28 overflow-y-auto rounded-lg border bg-muted/30 p-3 text-xs leading-relaxed text-foreground">
                {schedulingItem.content}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-3 border-t pt-4">
              <Button variant="outline" size="sm" onClick={() => setSchedulingItem(null)}>
                Cancel
              </Button>
              <Button
                size="sm"
                onClick={handleConfirmSchedule}
                className="bg-brand text-brand-foreground hover:bg-brand/90 gap-1.5"
              >
                <Send className="h-3.5 w-3.5" />
                Confirm & Add to Calendar
              </Button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}