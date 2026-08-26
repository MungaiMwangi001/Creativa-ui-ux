import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Building2,
  Globe2,
  Upload,
  Check,
  Globe,
  Trash2,
  AlertTriangle,
  ArrowRightLeft,
  Calendar,
  DollarSign,
  Layers,
} from "lucide-react";

import { SectionCard } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/settings/workspace")({
  head: () => ({
    meta: [
      { title: "Workspace Configuration — Creativa Settings" },
      {
        name: "description",
        content: "Manage workspace branding, custom domains, data retention, and workspace identity.",
      },
    ],
  }),
  component: WorkspaceSettingsPage,
});

export function WorkspaceSettingsPage() {
  const [workspaceName, setWorkspaceName] = useState("Creativa Global");
  const [workspaceSlug, setWorkspaceSlug] = useState("creativa-global");
  const [primaryCurrency, setPrimaryCurrency] = useState("USD");
  const [customDomain, setCustomDomain] = useState("app.creativa-agency.com");
  const [dataRetentionDays, setDataRetentionDays] = useState("90");
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteConfirmationInput, setDeleteConfirmationInput] = useState("");

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    setToastMessage("Workspace details updated successfully.");
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDeleteWorkspace = () => {
    if (deleteConfirmationInput === workspaceSlug) {
      alert("Workspace scheduled for permanent deletion.");
      setIsDeleteModalOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Card */}
      <SectionCard>
        <div className="flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold tracking-tight">
                Workspace Identity & Settings
              </h2>
              <p className="text-xs text-muted-foreground">
                Configure basic workspace details, branding assets, and default currencies.
              </p>
            </div>
          </div>
          <Button size="sm" onClick={handleSaveGeneral}>
            Save Changes
          </Button>
        </div>

        {toastMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-600 dark:text-emerald-400">
            <Check className="h-4 w-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        <form onSubmit={handleSaveGeneral} className="mt-6 space-y-6">
          {/* Logo Upload Section */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border bg-muted/40 font-bold text-lg text-muted-foreground overflow-hidden">
              {logoPreview ? (
                <img src={logoPreview} alt="Workspace Logo" className="h-full w-full object-cover" />
              ) : (
                workspaceName.slice(0, 2).toUpperCase()
              )}
            </div>

            <div className="space-y-1 text-xs">
              <label className="font-semibold text-foreground">Workspace Logo</label>
              <p className="text-[11px] text-muted-foreground">
                Square PNG, JPG, or SVG. Maximum file size: 2MB.
              </p>
              <div className="pt-1">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border bg-card px-2.5 py-1 text-xs font-medium hover:bg-muted">
                  <Upload className="h-3.5 w-3.5 text-muted-foreground" /> Upload Logo
                  <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                </label>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold">Workspace Name</label>
              <input
                type="text"
                required
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                className="mt-1 w-full rounded-md border bg-card p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
              />
            </div>

            <div>
              <label className="text-xs font-semibold">Workspace Slug (URL Identifier)</label>
              <div className="mt-1 flex items-center rounded-md border bg-card px-2">
                <span className="text-xs text-muted-foreground">creativa.app/</span>
                <input
                  type="text"
                  required
                  value={workspaceSlug}
                  onChange={(e) => setWorkspaceSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
                  className="w-full bg-transparent p-2 text-xs focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold flex items-center gap-1.5">
                <DollarSign className="h-3.5 w-3.5 text-brand" /> Primary Reporting Currency
              </label>
              <select
                value={primaryCurrency}
                onChange={(e) => setPrimaryCurrency(e.target.value)}
                className="mt-1.5 w-full cursor-pointer rounded-md border bg-card p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
              >
                <option value="USD">USD ($) — US Dollar</option>
                <option value="EUR">EUR (€) — Euro</option>
                <option value="GBP">GBP (£) — British Pound</option>
                <option value="KES">KES (KSh) — Kenyan Shilling</option>
                <option value="CAD">CAD ($) — Canadian Dollar</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-brand" /> Analytics Data Retention
              </label>
              <select
                value={dataRetentionDays}
                onChange={(e) => setDataRetentionDays(e.target.value)}
                className="mt-1.5 w-full cursor-pointer rounded-md border bg-card p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
              >
                <option value="30">30 Days</option>
                <option value="90">90 Days (Recommended)</option>
                <option value="365">1 Year</option>
                <option value="indefinite">Indefinite (Enterprise)</option>
              </select>
            </div>
          </div>
        </form>
      </SectionCard>

      {/* Custom Branding & Domain Settings */}
      <SectionCard title="Custom Branding & Domain">
        <div className="mt-2 space-y-4 text-xs">
          <div className="flex flex-col justify-between gap-4 rounded-xl border bg-card p-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Globe className="h-4 w-4 text-brand" />
                <span className="font-semibold text-foreground">White-label Domain</span>
                <Badge variant="secondary" className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px]">
                  CNAME Verified
                </Badge>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Serve shared client preview portals from your custom domain URL.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={customDomain}
                onChange={(e) => setCustomDomain(e.target.value)}
                className="rounded-md border bg-card p-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
              />
              <Button size="sm" variant="outline">
                Verify
              </Button>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Workspace Transfer & Danger Zone */}
      <SectionCard title="Danger Zone">
        <div className="mt-2 space-y-4 rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-xs">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <span className="font-semibold text-foreground">Transfer Workspace Ownership</span>
              <p className="text-[11px] text-muted-foreground">
                Transfer full administrative control and billing responsibilities to another team member.
              </p>
            </div>
            <Button variant="outline" size="sm" className="shrink-0 text-xs">
              <ArrowRightLeft className="mr-1.5 h-3.5 w-3.5" /> Transfer Ownership
            </Button>
          </div>

          <div className="border-t border-destructive/10 pt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <span className="font-semibold text-destructive">Delete This Workspace</span>
              <p className="text-[11px] text-muted-foreground">
                Permanently delete all campaigns, linked accounts, API tokens, and team resources.
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="shrink-0 bg-destructive text-destructive-foreground hover:bg-destructive/90 text-xs"
              onClick={() => setIsDeleteModalOpen(true)}
            >
              <Trash2 className="mr-1.5 h-3.5 w-3.5" /> Delete Workspace
            </Button>
          </div>
        </div>
      </SectionCard>

      {/* --- DELETE WORKSPACE MODAL --- */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl border bg-card p-6 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5" />
              <h3 className="font-display text-base font-semibold">Delete Workspace</h3>
            </div>
            <p className="text-xs text-muted-foreground">
              This action <strong>cannot be undone</strong>. To confirm deletion, please type the workspace slug{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">{workspaceSlug}</code> below:
            </p>

            <input
              type="text"
              placeholder={workspaceSlug}
              value={deleteConfirmationInput}
              onChange={(e) => setDeleteConfirmationInput(e.target.value)}
              className="w-full rounded-md border p-2 text-xs focus:outline-none focus:ring-1 focus:ring-destructive"
            />

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setIsDeleteModalOpen(false)}>
                Cancel
              </Button>
              <Button
                size="sm"
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                disabled={deleteConfirmationInput !== workspaceSlug}
                onClick={handleDeleteWorkspace}
              >
                Permanently Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}