import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Blocks,
  Search,
  CheckCircle2,
  ExternalLink,
  Settings2,
  AlertCircle,
  RefreshCw,
  Plus,
  ShieldCheck,
} from "lucide-react";

import { SectionCard } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/settings/integrations")({
  head: () => ({
    meta: [
      { title: "Integrations & Apps — Creativa Settings" },
      {
        name: "description",
        content: "Connect third-party tools, platforms, and services to your workspace.",
      },
    ],
  }),
  component: IntegrationsSettingsPage,
});

interface Integration {
  id: string;
  name: string;
  category: "Automation" | "Storage" | "Communication" | "Analytics" | "Design";
  description: string;
  icon: string;
  connected: boolean;
  lastSynced?: string;
  docsUrl: string;
}

export function IntegrationsSettingsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeConfigId, setActiveConfigId] = useState<string | null>(null);

  const [integrations, setIntegrations] = useState<Integration[]>([
    {
      id: "zapier",
      name: "Zapier",
      category: "Automation",
      description: "Automate workflows and trigger actions across 5,000+ apps.",
      icon: "⚡",
      connected: true,
      lastSynced: "5 mins ago",
      docsUrl: "https://zapier.com",
    },
    {
      id: "slack",
      name: "Slack",
      category: "Communication",
      description: "Receive instant project notifications and alerts in your channels.",
      icon: "💬",
      connected: true,
      lastSynced: "1 hour ago",
      docsUrl: "https://slack.com",
    },
    {
      id: "google-drive",
      name: "Google Drive",
      category: "Storage",
      description: "Sync and backup assets directly to your cloud storage buckets.",
      icon: "📁",
      connected: false,
      docsUrl: "https://drive.google.com",
    },
    {
      id: "figma",
      name: "Figma",
      category: "Design",
      description: "Import frames, components, and design assets directly into campaigns.",
      icon: "🎨",
      connected: false,
      docsUrl: "https://figma.com",
    },
    {
      id: "hubspot",
      name: "HubSpot",
      category: "Analytics",
      description: "Sync lead capture forms and campaign conversions with your CRM.",
      icon: "🟠",
      connected: false,
      docsUrl: "https://hubspot.com",
    },
    {
      id: "github",
      name: "GitHub",
      category: "Automation",
      description: "Trigger deployments and sync code snippets with repositories.",
      icon: "🐙",
      connected: true,
      lastSynced: "Yesterday",
      docsUrl: "https://github.com",
    },
  ]);

  const categories = ["All", "Automation", "Communication", "Storage", "Design", "Analytics"];

  const handleToggleConnect = (id: string) => {
    setIntegrations((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const isConnecting = !item.connected;
          return {
            ...item,
            connected: isConnecting,
            lastSynced: isConnecting ? "Just now" : undefined,
          };
        }
        return item;
      })
    );
  };

  const filteredIntegrations = integrations.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const activeIntegration = integrations.find((i) => i.id === activeConfigId);

  return (
    <div className="space-y-6">
      {/* Header & Overview Card */}
      <SectionCard>
        <div className="flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Blocks className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold tracking-tight">
                Integrations & Ecosystem
              </h2>
              <p className="text-xs text-muted-foreground">
                Connect third-party tools and services to streamline your publishing workflow.
              </p>
            </div>
          </div>
          <a
            href="https://docs.creativa.app/integrations"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-brand hover:underline"
          >
            Request Integration <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search integrations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-md border bg-card pl-9 pr-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
            />
          </div>

          {/* Category Badges Filter */}
          <div className="flex flex-wrap items-center gap-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md px-2.5 py-1 text-xs transition-all ${
                  selectedCategory === cat
                    ? "bg-brand text-brand-foreground font-medium"
                    : "bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Integration Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredIntegrations.length === 0 ? (
            <div className="col-span-full rounded-xl border border-dashed p-8 text-center text-xs text-muted-foreground">
              No integrations found matching your criteria.
            </div>
          ) : (
            filteredIntegrations.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-xl border bg-card p-4 transition-all hover:border-brand/40 shadow-xs"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg border bg-muted/30 text-lg">
                        {item.icon}
                      </span>
                      <div>
                        <h3 className="font-semibold text-sm">{item.name}</h3>
                        <Badge variant="secondary" className="text-[10px] font-normal px-1.5 py-0">
                          {item.category}
                        </Badge>
                      </div>
                    </div>

                    {item.connected ? (
                      <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-none text-[10px]">
                        Connected
                      </Badge>
                    ) : (
                      <Badge variant="outline" className="text-[10px] text-muted-foreground">
                        Not Connected
                      </Badge>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t pt-3">
                  <span className="text-[10px] text-muted-foreground">
                    {item.connected && item.lastSynced
                      ? `Synced ${item.lastSynced}`
                      : "Ready to pair"}
                  </span>

                  <div className="flex items-center gap-1.5">
                    {item.connected && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs px-2"
                        onClick={() => setActiveConfigId(item.id)}
                      >
                        <Settings2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                    <Button
                      variant={item.connected ? "outline" : "default"}
                      size="sm"
                      className="h-7 text-xs px-2.5"
                      onClick={() => handleToggleConnect(item.id)}
                    >
                      {item.connected ? "Disconnect" : "Connect"}
                    </Button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </SectionCard>

      {/* Webhooks & Custom Endpoint Quick Card */}
      <SectionCard title="Custom Webhooks & Triggers">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1 text-xs">
            <p className="font-medium text-foreground">
              Need custom event listening or automated payloads?
            </p>
            <p className="text-muted-foreground">
              Configure HTTP Webhooks to push real-time event notifications directly to your server endpoints.
            </p>
          </div>
          <Button variant="outline" size="sm" className="shrink-0 text-xs">
            <Plus className="mr-1.5 h-3.5 w-3.5" /> Configure Webhook
          </Button>
        </div>
      </SectionCard>

      {/* --- INTEGRATION CONFIGURATION MODAL --- */}
      {activeIntegration && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl border bg-card p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">{activeIntegration.icon}</span>
                <div>
                  <h3 className="font-semibold text-sm">{activeIntegration.name} Settings</h3>
                  <p className="text-[11px] text-muted-foreground">Active Connection</p>
                </div>
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px]">
                Connected
              </Badge>
            </div>

            <div className="space-y-3 text-xs">
              <div className="rounded-lg border bg-muted/30 p-3 space-y-1.5">
                <div className="flex justify-between font-medium">
                  <span className="text-muted-foreground">Sync Status</span>
                  <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" /> Healthy
                  </span>
                </div>
                <div className="flex justify-between text-muted-foreground text-[11px]">
                  <span>Last Event Received</span>
                  <span>{activeIntegration.lastSynced}</span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-semibold text-xs">Target Event Channels</label>
                <div className="space-y-1">
                  <label className="flex items-center gap-2 text-xs text-muted-foreground">
                    <input type="checkbox" defaultChecked className="rounded border-muted" />
                    Publish Completed
                  </label>
                  <label className="flex items-center gap-2 text-xs text-muted-foreground">
                    <input type="checkbox" defaultChecked className="rounded border-muted" />
                    System & Error Alerts
                  </label>
                  <label className="flex items-center gap-2 text-xs text-muted-foreground">
                    <input type="checkbox" className="rounded border-muted" />
                    Analytics Digest (Weekly)
                  </label>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center border-t pt-4">
              <Button
                variant="ghost"
                size="sm"
                className="h-8 text-xs text-destructive hover:bg-destructive/10"
                onClick={() => {
                  handleToggleConnect(activeIntegration.id);
                  setActiveConfigId(null);
                }}
              >
                Disconnect App
              </Button>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 text-xs"
                  onClick={() => setActiveConfigId(null)}
                >
                  Close
                </Button>
                <Button size="sm" className="h-8 text-xs" onClick={() => setActiveConfigId(null)}>
                  Save Changes
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}