import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Bell,
  Mail,
  Smartphone,
  Moon,
  Volume2,
  Check,
  Send,
  ShieldCheck,
  Zap,
} from "lucide-react";

import { SectionCard } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/settings/notifications")({
  head: () => ({
    meta: [
      { title: "Notification Preferences — Creativa Settings" },
      {
        name: "description",
        content: "Configure email, in-app, and push alerts for workspace activities.",
      },
    ],
  }),
  component: NotificationsSettingsPage,
});

interface NotificationRule {
  id: string;
  title: string;
  description: string;
  email: boolean;
  push: boolean;
  category: "campaigns" | "team" | "security" | "analytics";
}

export function NotificationsSettingsPage() {
  const [digestFrequency, setDigestFrequency] = useState<"daily" | "weekly" | "off">("daily");
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(false);
  const [startTime, setStartTime] = useState("22:00");
  const [endTime, setEndTime] = useState("07:00");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [rules, setRules] = useState<NotificationRule[]>([
    {
      id: "rule_1",
      title: "Campaign Publishing Alerts",
      description: "Get notified when scheduled posts or campaigns go live.",
      email: true,
      push: true,
      category: "campaigns",
    },
    {
      id: "rule_2",
      title: "Failed Post Dispatches",
      description: "Immediate alerts if a scheduled social post fails to publish.",
      email: true,
      push: true,
      category: "campaigns",
    },
    {
      id: "rule_3",
      title: "Team Mentions & Comments",
      description: "Notifications when team members tag you in workspace discussions.",
      email: true,
      push: true,
      category: "team",
    },
    {
      id: "rule_4",
      title: "New Team Member Joins",
      description: "Receive updates when new collaborators accept workspace invites.",
      email: false,
      push: true,
      category: "team",
    },
    {
      id: "rule_5",
      title: "Security & Login Anomalies",
      description: "Alerts for new device sign-ins, API key usage, or password changes.",
      email: true,
      push: true,
      category: "security",
    },
    {
      id: "rule_6",
      title: "Weekly Analytics Performance",
      description: "High-level summary of engagement metrics across linked accounts.",
      email: true,
      push: false,
      category: "analytics",
    },
  ]);

  const toggleRule = (id: string, channel: "email" | "push") => {
    setRules((prev) =>
      prev.map((rule) => {
        if (rule.id === id) {
          return { ...rule, [channel]: !rule[channel] };
        }
        return rule;
      })
    );
  };

  const handleSendTestNotification = () => {
    setToastMessage("Test notification sent! Check your email and browser push inbox.");
    setTimeout(() => setToastMessage(null), 4000);
  };

  return (
    <div className="space-y-6">
      {/* Overview & Test Banner */}
      <SectionCard>
        <div className="flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold tracking-tight">
                Notification Preferences
              </h2>
              <p className="text-xs text-muted-foreground">
                Control how and when you receive workspace activity alerts.
              </p>
            </div>
          </div>
          <Button size="sm" variant="outline" onClick={handleSendTestNotification}>
            <Send className="mr-1.5 h-3.5 w-3.5" /> Send Test Alert
          </Button>
        </div>

        {toastMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-600 dark:text-emerald-400">
            <Check className="h-4 w-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Global Digest Configuration */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="space-y-2 rounded-xl border bg-card p-4">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-brand" />
              <h3 className="font-semibold text-xs">Email Digest Frequency</h3>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Consolidate non-urgent updates into a single periodic email digest.
            </p>
            <div className="pt-2">
              <select
                value={digestFrequency}
                onChange={(e) => setDigestFrequency(e.target.value as any)}
                className="w-full cursor-pointer rounded-md border bg-card p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
              >
                <option value="daily">Daily Morning Digest (8:00 AM)</option>
                <option value="weekly">Weekly Digest (Mondays)</option>
                <option value="off">Off (Real-time emails only)</option>
              </select>
            </div>
          </div>

          {/* Quiet Hours Configuration */}
          <div className="space-y-2 rounded-xl border bg-card p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Moon className="h-4 w-4 text-brand" />
                <h3 className="font-semibold text-xs">Quiet Hours</h3>
              </div>
              <label className="relative inline-flex cursor-pointer items-center">
                <input
                  type="checkbox"
                  checked={quietHoursEnabled}
                  onChange={(e) => setQuietHoursEnabled(e.target.checked)}
                  className="peer sr-only"
                />
                <div className="h-5 w-9 rounded-full bg-muted peer-checked:bg-brand after:absolute after:top-[2px] after:left-[2px] after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-all peer-checked:after:translate-x-full" />
              </label>
            </div>
            <p className="text-[11px] text-muted-foreground">
              Mute push notifications during specified non-working hours.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <input
                type="time"
                value={startTime}
                disabled={!quietHoursEnabled}
                onChange={(e) => setStartTime(e.target.value)}
                className="rounded-md border bg-card p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand disabled:opacity-50"
              />
              <span className="text-xs text-muted-foreground">to</span>
              <input
                type="time"
                value={endTime}
                disabled={!quietHoursEnabled}
                onChange={(e) => setEndTime(e.target.value)}
                className="rounded-md border bg-card p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand disabled:opacity-50"
              />
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Granular Channel Matrix */}
      <SectionCard title="Notification Events & Channels">
        <div className="mt-2 divide-y">
          {/* Table Header */}
          <div className="grid grid-cols-12 pb-3 text-xs font-semibold text-muted-foreground">
            <div className="col-span-8 sm:col-span-9">Event Type</div>
            <div className="col-span-2 sm:col-span-1 text-center flex items-center justify-center gap-1">
              <Mail className="h-3.5 w-3.5" /> Email
            </div>
            <div className="col-span-2 sm:col-span-2 text-center flex items-center justify-center gap-1">
              <Smartphone className="h-3.5 w-3.5" /> Push / In-App
            </div>
          </div>

          {/* Rule Rows */}
          {rules.map((rule) => (
            <div
              key={rule.id}
              className="grid grid-cols-12 items-center py-4 text-xs transition-colors hover:bg-muted/30"
            >
              <div className="col-span-8 space-y-0.5 sm:col-span-9 pr-4">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground">{rule.title}</span>
                  {rule.category === "security" && (
                    <Badge variant="secondary" className="text-[9px] px-1.5 py-0 bg-amber-500/10 text-amber-600 dark:text-amber-400">
                      Security Priority
                    </Badge>
                  )}
                </div>
                <p className="text-[11px] text-muted-foreground">{rule.description}</p>
              </div>

              {/* Email Checkbox */}
              <div className="col-span-2 flex justify-center sm:col-span-1">
                <input
                  type="checkbox"
                  checked={rule.email}
                  onChange={() => toggleRule(rule.id, "email")}
                  className="h-4 w-4 rounded border-muted text-brand focus:ring-brand cursor-pointer accent-brand"
                />
              </div>

              {/* Push Checkbox */}
              <div className="col-span-2 flex justify-center sm:col-span-2">
                <input
                  type="checkbox"
                  checked={rule.push}
                  onChange={() => toggleRule(rule.id, "push")}
                  className="h-4 w-4 rounded border-muted text-brand focus:ring-brand cursor-pointer accent-brand"
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}