import { useState } from "react";
import { createFileRoute, Link, Outlet, useLocation } from "@tanstack/react-router";
import {
  User,
  Sliders,
  Bell,
  Blocks,
  Key,
  CreditCard,
  Building2,
  Share2,
  Settings2,
  Sparkles,
  Download,
  Trash2,
  ChevronRight,
  Settings,
  ArrowLeft,
  SlidersHorizontal,
  Menu,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/settings")({
  component: SettingsLayout,
});

interface NavGroup {
  groupName: string;
  items: {
    label: string;
    to: string;
    icon: React.ElementType;
    isNew?: boolean;
  }[];
}

const navGroups: NavGroup[] = [
  {
    groupName: "Account & Personal",
    items: [
      { label: "Profile", to: "/settings/account", icon: User },
      { label: "Preferences", to: "/settings/preferences", icon: SlidersHorizontal },
      { label: "Notifications", to: "/settings/notifications", icon: Bell },
      { label: "Security", to: "/settings/security", icon: Key },
    ],
  },
  {
    groupName: "Workspace",
    items: [
      { label: "Workspace Details", to: "/settings/workspace", icon: Building2 },
      { label: "Brand Settings", to: "/settings/brand-voice", icon: Settings2 },
      { label: "Social Accounts", to: "/settings/social-accounts", icon: Share2 },
      { label: "Default Settings", to: "/settings/defaults", icon: Sliders },
      { label: "Content Preferences", to: "/settings/content-preferences", icon: Settings },
      { label: "AI Preferences", to: "/settings/ai-preferences", icon: Sparkles, isNew: true },
    ],
  },
  {
    groupName: "Management & Billing",
    items: [
      { label: "Integrations", to: "/settings/integrations", icon: Blocks },
      { label: "API Keys", to: "/settings/api", icon: Key },
      { label: "Billing & Plans", to: "/settings/billing", icon: CreditCard },
      { label: "Import & Export", to: "/settings/import-export", icon: Download },
      { label: "Recycle Bin", to: "/settings/recycle-bin", icon: Trash2 },
    ],
  },
];

export function SettingsLayout() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Locate active item to present in header when on mobile screens
  const activeNavItem = navGroups
    .flatMap((g) => g.items)
    .find((item) => item.to === location.pathname);

  return (
    <div className="container mx-auto max-w-7xl px-4 py-8">
      {/* Top Header Section */}
      <div className="mb-6 flex flex-col gap-4 border-b pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <Settings className="h-3.5 w-3.5" />
            <span>Workspace</span>
            <ChevronRight className="h-3 w-3" />
            <span className="text-foreground">Settings</span>
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight">
            Settings & Configuration
          </h1>
          <p className="text-xs text-muted-foreground">
            Manage your personal profile, workspace defaults, content preferences, and integrations.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-2">
          {/* Mobile Navigation Trigger Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMobileMenuOpen(true)}
            className="flex items-center gap-2 lg:hidden text-xs"
          >
            <Menu className="h-4 w-4" />
            <span>Settings Menu ({activeNavItem?.label || "Overview"})</span>
          </Button>

          {/* Return to Main Dashboard */}
          <Button variant="outline" size="sm" asChild className="gap-2 text-xs">
            <Link to="/dashboard" className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Return to Main Dashboard</span>
              <span className="sm:hidden">Dashboard</span>
            </Link>
          </Button>
        </div>
      </div>

      {/* Main Grid: Sidebar Left (col-span-3) -> Main Content Right (col-span-9) */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Desktop Sidebar Navigation (Left Side) */}
        <aside className="lg:col-span-3">
          <nav className="sticky top-6 hidden space-y-6 lg:block">
            {navGroups.map((group) => (
              <div key={group.groupName} className="space-y-1.5">
                <h2 className="px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {group.groupName}
                </h2>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.to;

                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-all ${
                        isActive
                          ? "bg-brand/10 text-brand dark:bg-brand/20 font-semibold"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {item.isNew && (
                          <Badge className="bg-brand text-brand-foreground text-[9px] px-1.5 py-0 font-bold uppercase">
                            NEW
                          </Badge>
                        )}
                        {isActive && <ChevronRight className="h-3.5 w-3.5 shrink-0" />}
                      </div>
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content View (Right Side) */}
        <main className="lg:col-span-9">
          <Outlet />
        </main>
      </div>

      {/* Mobile Drawer (Left-Aligned) */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* Dark Overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Left Drawer Sheet */}
          <div className="relative mr-auto flex h-full w-full max-w-xs flex-col bg-card p-6 shadow-2xl border-r">
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-2">
                <Settings className="h-4 w-4 text-brand" />
                <span className="font-display text-sm font-bold">Settings Menu</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="h-8 w-8 p-0"
                onClick={() => setMobileMenuOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>

            {/* Scrollable Nav Items */}
            <div className="mt-4 flex-1 overflow-y-auto space-y-6 pr-1">
              {navGroups.map((group) => (
                <div key={group.groupName} className="space-y-1.5">
                  <h3 className="px-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {group.groupName}
                  </h3>
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.to;

                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-medium transition-all ${
                          isActive
                            ? "bg-brand text-brand-foreground font-semibold"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="h-4 w-4 shrink-0" />
                          <span>{item.label}</span>
                        </div>

                        {item.isNew && (
                          <Badge className="bg-brand text-brand-foreground text-[9px] px-1.5 py-0 font-extrabold uppercase">
                            NEW
                          </Badge>
                        )}
                      </Link>
                    );
                  })}
                </div>
              ))}
            </div>

            {/* Drawer Footer */}
            <div className="border-t pt-4 mt-auto">
              <Button
                variant="outline"
                size="sm"
                asChild
                className="w-full justify-center gap-2 text-xs"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Link to="/dashboard" className="flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" />
                  Return to Main Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}