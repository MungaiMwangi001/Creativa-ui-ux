import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Sparkles,
  Save,
  Plus,
  Check,
  BookOpen,
  Volume2,
  ShieldAlert,
  Sliders,
  UploadCloud,
  FileText,
  BadgeAlert,
  RotateCcw,
  Bot,
} from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { SectionCard } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/settings/brand-voice")({
  head: () => ({
    meta: [
      { title: "Brand Voice Settings — Sparkly AI" },
      { name: "description", content: "Fine-tune Sparkly AI to speak in your unique brand voice, guidelines, and vocabulary rules." },
    ],
  }),
  component: BrandVoiceSettingsPage,
});

interface VoiceProfile {
  id: string;
  name: string;
  description: string;
  isDefault: boolean;
  archetype: string;
}

export function BrandVoiceSettingsPage() {
  const [isSaved, setIsSaved] = useState(false);
  const [newKeyword, setNewKeyword] = useState("");
  const [newBannedWord, setNewBannedWord] = useState("");

  // Brand Voice Memory State
  const [brandName, setBrandName] = useState("Creativa Studio");
  const [tagline, setTagline] = useState("Empowering creators with automated social growth.");
  const [brandMission, setBrandMission] = useState(
    "We craft intuitive tools for modern content creators, founders, and social media managers. Our tone is always inspiring, actionable, witty, and backed by real metrics."
  );

  // Parameter Sliders
  const [formality, setFormality] = useState([30]);
  const [humor, setHumor] = useState([65]);
  const [enthusiasm, setEnthusiasm] = useState([80]);

  // Keywords & Vocabulary
  const [keywords, setKeywords] = useState(["Actionable", "Creator-First", "Data-Backed", "Growth", "Streamlined"]);
  const [bannedWords, setBannedWords] = useState(["Synergy", "Revolutionary", "Cheap", "Growth-Hack", "Guaranteed"]);

  // Sample Text Training
  const [trainingSamples, setTrainingSamples] = useState(
    "Stop wasting 10 hours a week on manual scheduling. Real creator growth happens when you systemize your distribution. Here is how our team publishes 20+ posts across 4 networks in under 15 minutes."
  );

  // Saved Profiles List
  const [profiles, setProfiles] = useState<VoiceProfile[]>([
    {
      id: "1",
      name: "Default Brand Voice",
      description: "Primary witty & actionable creator persona",
      isDefault: true,
      archetype: "Creator Mentor",
    },
    {
      id: "2",
      name: "Product Updates / Corporate",
      description: "More formal tone for major feature announcements & PR",
      isDefault: false,
      archetype: "Professional Specialist",
    },
    {
      id: "3",
      name: "Community & Hype",
      description: "High-energy meme-adjacent voice for Discord & Twitter",
      isDefault: false,
      archetype: "Hype Builder",
    },
  ]);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  const addKeyword = () => {
    if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
      setKeywords([...keywords, newKeyword.trim()]);
      setNewKeyword("");
    }
  };

  const removeKeyword = (word: string) => {
    setKeywords(keywords.filter((k) => k !== word));
  };

  const addBannedWord = () => {
    if (newBannedWord.trim() && !bannedWords.includes(newBannedWord.trim())) {
      setBannedWords([...bannedWords, newBannedWord.trim()]);
      setNewBannedWord("");
    }
  };

  const removeBannedWord = (word: string) => {
    setBannedWords(bannedWords.filter((w) => w !== word));
  };

  const setDefaultProfile = (id: string) => {
    setProfiles(
      profiles.map((p) => ({
        ...p,
        isDefault: p.id === id,
      }))
    );
  };

  return (
    <AppShell
      icon={<Sparkles className="h-5 w-5 text-brand" />}
      title="Brand Voice & Memory Settings"
      subtitle="Train Sparkly AI to speak in your custom tone, adhere to your guidelines, and avoid forbidden vocabulary."
      actions={
        <Button onClick={handleSave} className="bg-brand text-brand-foreground hover:bg-brand/90 gap-2">
          {isSaved ? <Check className="h-4 w-4 text-emerald-400" /> : <Save className="h-4 w-4" />}
          <span>{isSaved ? "Voice Saved!" : "Save Brand Memory"}</span>
        </Button>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        {/* Main Settings Studio */}
        <div className="space-y-6">
          {/* Active Voice Profiles Selector */}
          <SectionCard
            title="Voice Profiles"
            action={
              <Button variant="outline" size="sm" className="h-8 gap-1 text-xs">
                <Plus className="h-3.5 w-3.5" /> New Profile
              </Button>
            }
          >
            <div className="grid gap-3 sm:grid-cols-3">
              {profiles.map((profile) => (
                <div
                  key={profile.id}
                  onClick={() => setDefaultProfile(profile.id)}
                  className={`cursor-pointer rounded-xl border p-3.5 transition-all relative ${
                    profile.isDefault
                      ? "border-brand bg-brand/5 shadow-sm"
                      : "border-border bg-card hover:border-brand/40 hover:bg-muted/30"
                  }`}
                >
                  {profile.isDefault && (
                    <Badge className="absolute top-3 right-3 bg-brand text-[10px] py-0 px-1.5">
                      Active
                    </Badge>
                  )}
                  <div className="flex items-center gap-2 mb-1">
                    <Volume2 className={`h-4 w-4 ${profile.isDefault ? "text-brand" : "text-muted-foreground"}`} />
                    <span className="font-semibold text-xs text-foreground truncate">{profile.name}</span>
                  </div>
                  <p className="text-[11px] text-muted-foreground line-clamp-2">{profile.description}</p>
                  <div className="mt-2 text-[10px] font-medium text-brand">{profile.archetype}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* Core Brand Identity */}
          <SectionCard
            title={
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-brand" />
                <span>Core Brand Identity</span>
              </div>
            }
          >
            <div className="space-y-4 text-xs">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="font-semibold text-foreground mb-1 block">Brand Name</label>
                  <input
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full rounded-md border bg-background px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
                <div>
                  <label className="font-semibold text-foreground mb-1 block">Primary Tagline</label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    className="w-full rounded-md border bg-background px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-foreground mb-1 block">
                  Brand Mission & Personality Summary
                </label>
                <Textarea
                  value={brandMission}
                  onChange={(e) => setBrandMission(e.target.value)}
                  className="min-h-20 text-xs resize-none leading-relaxed"
                  placeholder="Describe your audience, brand positioning, and overall vibe..."
                />
              </div>
            </div>
          </SectionCard>

          {/* Tone Sliders */}
          <SectionCard
            title={
              <div className="flex items-center gap-2">
                <Sliders className="h-4 w-4 text-brand" />
                <span>Tone Sliders</span>
              </div>
            }
          >
            <div className="space-y-5 text-xs">
              <div>
                <div className="flex justify-between font-semibold mb-1.5">
                  <span>Casual & Conversational</span>
                  <span className="text-brand font-mono">{formality[0]}%</span>
                  <span>Formal & Executive</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formality[0]}
                  onChange={(e) => setFormality([Number(e.target.value)])}
                  className="w-full accent-brand cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1.5">
                  <span>Serious & Direct</span>
                  <span className="text-brand font-mono">{humor[0]}%</span>
                  <span>Witty & Meme-Friendly</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={humor[0]}
                  onChange={(e) => setHumor([Number(e.target.value)])}
                  className="w-full accent-brand cursor-pointer"
                />
              </div>

              <div>
                <div className="flex justify-between font-semibold mb-1.5">
                  <span>Calm & Reserved</span>
                  <span className="text-brand font-mono">{enthusiasm[0]}%</span>
                  <span>High Energy & Hype</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={enthusiasm[0]}
                  onChange={(e) => setEnthusiasm([Number(e.target.value)])}
                  className="w-full accent-brand cursor-pointer"
                />
              </div>
            </div>
          </SectionCard>

          {/* Vocabulary & Guardrails */}
          <div className="grid gap-6 sm:grid-cols-2">
            {/* Preferred Keywords */}
            <SectionCard
              title={
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-500" />
                  <span>Preferred Vocabulary</span>
                </div>
              }
            >
              <div className="space-y-3 text-xs">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addKeyword()}
                    placeholder="Add preferred word/phrase..."
                    className="flex-1 rounded-md border bg-background px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                  <Button size="sm" onClick={addKeyword} className="h-8">
                    Add
                  </Button>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {keywords.map((word) => (
                    <Badge key={word} variant="secondary" className="gap-1 py-1 px-2 text-xs">
                      {word}
                      <button onClick={() => removeKeyword(word)} className="hover:text-destructive">
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </SectionCard>

            {/* Banned Vocabulary */}
            <SectionCard
              title={
                <div className="flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4 text-rose-500" />
                  <span>Forbidden / Banned Words</span>
                </div>
              }
            >
              <div className="space-y-3 text-xs">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newBannedWord}
                    onChange={(e) => setNewBannedWord(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && addBannedWord()}
                    placeholder="Add word to avoid..."
                    className="flex-1 rounded-md border bg-background px-2.5 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                  <Button size="sm" variant="destructive" onClick={addBannedWord} className="h-8">
                    Ban
                  </Button>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {bannedWords.map((word) => (
                    <Badge
                      key={word}
                      variant="outline"
                      className="gap-1 py-1 px-2 text-xs border-rose-500/30 text-rose-600 dark:text-rose-400 bg-rose-500/5"
                    >
                      {word}
                      <button onClick={() => removeBannedWord(word)} className="hover:text-rose-700">
                        ×
                      </button>
                    </Badge>
                  ))}
                </div>
              </div>
            </SectionCard>
          </div>

          {/* Style Sample Training */}
          <SectionCard
            title={
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-brand" />
                <span>Fine-Tuning Writing Samples</span>
              </div>
            }
          >
            <div className="space-y-3 text-xs">
              <p className="text-muted-foreground">
                Paste high-performing past social posts or brand guidelines here. Sparkly AI will analyze the syntax, structure, and cadence.
              </p>

              <Textarea
                value={trainingSamples}
                onChange={(e) => setTrainingSamples(e.target.value)}
                className="min-h-25 text-xs resize-none font-sans leading-relaxed"
              />

              <div className="flex items-center justify-between pt-1">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <UploadCloud className="h-4 w-4" />
                  <span>Or upload PDF style guide (.pdf, .txt)</span>
                </div>
                <Button variant="outline" size="sm" className="h-7 text-xs">
                  Analyze Sample Cadence
                </Button>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* Sidebar Status & Model Diagnostics */}
        <aside className="space-y-4">
          <SectionCard
            title={
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4 text-brand" />
                <span>Brand Memory Status</span>
              </div>
            }
          >
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">AI Alignment Rating</span>
                <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">96% High Match</Badge>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Active Profile</span>
                <span className="font-semibold text-foreground">Creator Mentor</span>
              </div>
              <div className="flex items-center justify-between border-b pb-2">
                <span className="text-muted-foreground">Training Samples</span>
                <span className="font-mono">14 Posts</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Forbidden Rules</span>
                <span className="font-mono">{bannedWords.length} Words Enforced</span>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Quick Test Generator">
            <div className="space-y-2 text-xs">
              <p className="text-muted-foreground">Test how Sparkly AI writes with your current saved rules.</p>
              <div className="rounded-lg border bg-muted/30 p-3 italic text-foreground leading-relaxed">
                "Stop wasting 10 hours a week on manual scheduling. Real creator growth happens when you systemize your distribution. 🚀"
              </div>
              <Button variant="outline" size="sm" className="w-full gap-1.5 mt-2">
                <RotateCcw className="h-3.5 w-3.5" /> Re-test Voice Output
              </Button>
            </div>
          </SectionCard>

          <SectionCard>
            <div className="flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-300">
              <BadgeAlert className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block mb-0.5">Team Synchronization:</span>
                Changes saved here will automatically apply to all workspace team members using Sparkly AI studio.
              </div>
            </div>
          </SectionCard>
        </aside>
      </div>
    </AppShell>
  );
}