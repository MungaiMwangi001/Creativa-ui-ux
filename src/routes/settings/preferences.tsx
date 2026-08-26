import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Sliders,
  Sun,
  Moon,
  Monitor,
  Globe,
  Clock,
  Eye,
  Sparkles,
  Check,
  LayoutGrid,
} from "lucide-react";

import { SectionCard } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/settings/preferences")({
  head: () => ({
    meta: [
      { title: "Workspace Preferences — Creativa Settings" },
      {
        name: "description",
        content: "Customize interface themes, regional settings, and workspace behavior.",
      },
    ],
  }),
  component: PreferencesSettingsPage,
});

export function PreferencesSettingsPage() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  const [language, setLanguage] = useState("en-US");
  const [timezone, setTimezone] = useState("UTC-05:00");
  const [density, setDensity] = useState<"comfortable" | "compact">("comfortable");
  const [reducedMotion, setReducedMotion] = useState(false);
  const [autoSave, setAutoSave] = useState(true);
  const [defaultVisibility, setDefaultVisibility] = useState("private");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleSavePreferences = () => {
    setToastMessage("Preferences updated successfully.");
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <SectionCard>
        <div className="flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Sliders className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold tracking-tight">
                Workspace Preferences
              </h2>
              <p className="text-xs text-muted-foreground">
                Tailor your appearance, localization options, and default drafting behaviors.
              </p>
            </div>
          </div>
          <Button size="sm" onClick={handleSavePreferences}>
            Save Preferences
          </Button>
        </div>

        {toastMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-600 dark:text-emerald-400">
            <Check className="h-4 w-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Theme Preference Selection */}
        <div className="mt-6 space-y-3">
          <label className="text-xs font-semibold">Interface Appearance</label>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setTheme("light")}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-4 text-xs font-medium transition-all ${
                theme === "light"
                  ? "border-brand bg-brand/5 text-brand ring-1 ring-brand"
                  : "bg-card text-muted-foreground hover:border-foreground/20 hover:text-foreground"
              }`}
            >
              <Sun className="h-5 w-5" />
              Light
            </button>

            <button
              type="button"
              onClick={() => setTheme("dark")}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-4 text-xs font-medium transition-all ${
                theme === "dark"
                  ? "border-brand bg-brand/5 text-brand ring-1 ring-brand"
                  : "bg-card text-muted-foreground hover:border-foreground/20 hover:text-foreground"
              }`}
            >
              <Moon className="h-5 w-5" />
              Dark
            </button>

            <button
              type="button"
              onClick={() => setTheme("system")}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border p-4 text-xs font-medium transition-all ${
                theme === "system"
                  ? "border-brand bg-brand/5 text-brand ring-1 ring-brand"
                  : "bg-card text-muted-foreground hover:border-foreground/20 hover:text-foreground"
              }`}
            >
              <Monitor className="h-5 w-5" />
              System
            </button>
          </div>
        </div>
      </SectionCard>

      {/* Regional & Localization Settings */}
      <SectionCard title="Localization & Regional Settings">
        <div className="mt-2 grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-brand" /> Interface Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="mt-1.5 w-full cursor-pointer rounded-md border bg-card p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
            >
              <option value="en-US">English (US)</option>
              <option value="en-GB">English (UK)</option>
              <option value="es-ES">Español</option>
              <option value="fr-FR">Français</option>
              <option value="de-DE">Deutsch</option>
              <option value="ja-JP">日本語</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-brand" /> Primary Timezone
            </label>
            <select
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="mt-1.5 w-full cursor-pointer rounded-md border bg-card p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
            >
              <option value="UTC-08:00">Pacific Time (US & Canada) (UTC-08:00)</option>
              <option value="UTC-05:00">Eastern Time (US & Canada) (UTC-05:00)</option>
              <option value="UTC+00:00">Greenwich Mean Time (UTC+00:00)</option>
              <option value="UTC+01:00">Central European Time (UTC+01:00)</option>
              <option value="UTC+03:00">East Africa Time (UTC+03:00)</option>
              <option value="UTC+09:00">Japan Standard Time (UTC+09:00)</option>
            </select>
          </div>
        </div>
      </SectionCard>

      {/* Editor & Content Behavior */}
      <SectionCard title="Drafting & Default Behaviors">
        <div className="mt-2 space-y-4 text-xs">
          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <span className="font-semibold text-foreground">Default Post Visibility</span>
              <p className="text-[11px] text-muted-foreground">
                Set the initial privacy level for new draft posts.
              </p>
            </div>
            <select
              value={defaultVisibility}
              onChange={(e) => setDefaultVisibility(e.target.value)}
              className="cursor-pointer rounded-md border bg-card p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
            >
              <option value="private">Private (Workspace Only)</option>
              <option value="team">Team Shared</option>
              <option value="public">Public Unlisted</option>
            </select>
          </div>

          <div className="flex items-center justify-between border-b pb-3">
            <div>
              <span className="font-semibold text-foreground">Automatic Cloud Draft Saving</span>
              <p className="text-[11px] text-muted-foreground">
                Automatically sync content edits every 5 seconds.
              </p>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                checked={autoSave}
                onChange={(e) => setAutoSave(e.target.checked)}
                className="peer sr-only"
              />
              <div className="h-5 w-9 rounded-full bg-muted peer-checked:bg-brand after:absolute after:top-[2px] after:left-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all peer-checked:after:translate-x-full" />
            </label>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <span className="font-semibold text-foreground">Reduced Interface Motion</span>
              <p className="text-[11px] text-muted-foreground">
                Minimize UI animations and transition effects across the application.
              </p>
            </div>
            <label className="relative inline-flex cursor-pointer items-center">
              <input
                type="checkbox"
                checked={reducedMotion}
                onChange={(e) => setReducedMotion(e.target.checked)}
                className="peer sr-only"
              />
              <div className="h-5 w-9 rounded-full bg-muted peer-checked:bg-brand after:absolute after:top-[2px] after:left-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all peer-checked:after:translate-x-full" />
            </label>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}