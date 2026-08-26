import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Code2,
  Key,
  Copy,
  Check,
  Plus,
  Trash2,
  Eye,
  EyeOff,
  ShieldAlert,
  Terminal,
  ExternalLink,
} from "lucide-react";

import { SectionCard } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/settings/api")({
  head: () => ({
    meta: [
      { title: "API Keys — Creativa Settings" },
      {
        name: "description",
        content: "Manage API tokens and access keys for developer integrations.",
      },
    ],
  }),
  component: ApiSettingsPage,
});

interface ApiKeyItem {
  id: string;
  name: string;
  key: string;
  created: string;
  lastUsed: string;
  scopes: string[];
}

export function ApiSettingsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [visibleKeys, setVisibleKeys] = useState<Record<string, boolean>>({});
  const [isGenerateModalOpen, setIsGenerateModalOpen] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [newKeyScope, setNewKeyScope] = useState("Read & Write");

  const [apiKeys, setApiKeys] = useState<ApiKeyItem[]>([
    {
      id: "key_1",
      name: "Zapier Automation Token",
      key: "crt_live_9f8d7e6a5b4c3d2e1f0a9b8c7d6e5f4a",
      created: "May 12, 2025",
      lastUsed: "2 minutes ago",
      scopes: ["read:posts", "write:posts"],
    },
    {
      id: "key_2",
      name: "Custom Webhook Publisher",
      key: "crt_live_1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d",
      created: "Jan 18, 2025",
      lastUsed: "Yesterday at 4:15 PM",
      scopes: ["read:analytics", "write:media"],
    },
  ]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const toggleVisibility = (id: string) => {
    setVisibleKeys((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCreateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    const newKey: ApiKeyItem = {
      id: `key_${Date.now()}`,
      name: newKeyName,
      key: `crt_live_${Math.random().toString(36).substring(2)}${Math.random().toString(36).substring(2)}`,
      created: "Just now",
      lastUsed: "Never",
      scopes: newKeyScope === "Read Only" ? ["read:all"] : ["read:all", "write:all"],
    };

    setApiKeys([newKey, ...apiKeys]);
    setNewKeyName("");
    setIsGenerateModalOpen(false);
  };

  const handleRevokeKey = (id: string) => {
    if (confirm("Are you sure you want to revoke this API key? Applications using it will instantly lose access.")) {
      setApiKeys(apiKeys.filter((k) => k.id !== id));
    }
  };

  const maskKey = (key: string) => {
    return `${key.slice(0, 9)}${"•".repeat(18)}${key.slice(-4)}`;
  };

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <SectionCard>
        <div className="flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Code2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold tracking-tight">
                Developer API Keys
              </h2>
              <p className="text-xs text-muted-foreground">
                Authenticate REST requests and custom integrations with your workspace.
              </p>
            </div>
          </div>
          <Button size="sm" onClick={() => setIsGenerateModalOpen(true)}>
            <Plus className="mr-1.5 h-3.5 w-3.5" /> Generate New Key
          </Button>
        </div>

        {/* API Key Warning */}
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs text-amber-700 dark:text-amber-400">
          <ShieldAlert className="h-4 w-4 shrink-0" />
          <div>
            Keep your API keys secret! Do not share secret keys in public code repositories or client-side applications.
          </div>
        </div>

        {/* API Keys List */}
        <div className="mt-6 space-y-4">
          {apiKeys.length === 0 ? (
            <div className="rounded-xl border border-dashed p-8 text-center text-xs text-muted-foreground">
              No API keys generated yet. Click "Generate New Key" to create one.
            </div>
          ) : (
            apiKeys.map((item) => {
              const isVisible = !!visibleKeys[item.id];
              const isCopied = copiedId === item.id;

              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border bg-card p-4 transition-all hover:border-brand/40 sm:flex-row sm:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Key className="h-3.5 w-3.5 text-brand" />
                      <span className="font-semibold text-sm">{item.name}</span>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                      <span>{isVisible ? item.key : maskKey(item.key)}</span>
                      <button
                        onClick={() => toggleVisibility(item.id)}
                        className="text-muted-foreground hover:text-foreground"
                        title={isVisible ? "Hide Key" : "Show Key"}
                      >
                        {isVisible ? (
                          <EyeOff className="h-3.5 w-3.5" />
                        ) : (
                          <Eye className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <button
                        onClick={() => handleCopy(item.id, item.key)}
                        className="text-muted-foreground hover:text-foreground"
                        title="Copy Key"
                      >
                        {isCopied ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {item.scopes.map((scope) => (
                        <Badge
                          key={scope}
                          variant="secondary"
                          className="text-[10px] font-mono font-normal"
                        >
                          {scope}
                        </Badge>
                      ))}
                      <span className="text-[11px] text-muted-foreground">
                        • Created {item.created} • Last used: {item.lastUsed}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 border-t pt-2 sm:border-t-0 sm:pt-0">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 text-xs text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => handleRevokeKey(item.id)}
                    >
                      <Trash2 className="mr-1 h-3.5 w-3.5" /> Revoke
                    </Button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </SectionCard>

      {/* Developer Documentation Reference */}
      <SectionCard title="API Quick Start">
        <div className="space-y-3 text-xs">
          <p className="text-muted-foreground">
            Include your secret key in HTTP request headers as a Bearer token:
          </p>
          <div className="flex items-center gap-2 rounded-lg bg-zinc-950 p-3 font-mono text-zinc-100 dark:bg-zinc-900">
            <Terminal className="h-4 w-4 shrink-0 text-brand" />
            <code className="text-[11px] overflow-x-auto">
              Authorization: Bearer crt_live_your_api_key_here
            </code>
          </div>
          <div className="pt-2">
            <a
              href="https://docs.creativa.app"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-brand hover:underline text-xs"
            >
              Explore Full REST API Documentation <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
      </SectionCard>

      {/* --- GENERATE KEY MODAL --- */}
      {isGenerateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl border bg-card p-6 shadow-xl">
            <h3 className="font-display text-base font-semibold">Generate API Key</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Give your new key a descriptive name to identify where it will be used.
            </p>

            <form onSubmit={handleCreateKey} className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-semibold">Key Name</label>
                <input
                  type="text"
                  placeholder="e.g. Production Webhook Server"
                  required
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  className="mt-1 w-full rounded-md border p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label className="text-xs font-semibold">Permissions Scope</label>
                <select
                  value={newKeyScope}
                  onChange={(e) => setNewKeyScope(e.target.value)}
                  className="mt-1 w-full cursor-pointer rounded-md border p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand bg-card"
                >
                  <option value="Read & Write">Read & Write (Full Access)</option>
                  <option value="Read Only">Read Only</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsGenerateModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Generate Token
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}