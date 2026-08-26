import { useState, useRef, ChangeEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Settings as SettingsIcon,
  User,
  Palette,
  Share2,
  SlidersHorizontal,
  FileText,
  Sparkles,
  Import,
  Trash2,
  Upload,
  KeyRound,
  Globe,
  Languages,
  ArrowLeft,
  Check,
  ChevronDown,
  X,
  AlertTriangle,
  Users,
  CreditCard,
  Bell,
  ShieldCheck,
  Plug,
  Sliders,
  Code2,
  Building2,
} from "lucide-react";

import { AppShell } from "@/components/app-shell";
import { SectionCard, PlatformIcon } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const Route = createFileRoute("/setting_s")({
  head: () => ({
    meta: [
      { title: "Settings — Creativa" },
      {
        name: "description",
        content: "Manage your account, preferences and workspace settings.",
      },
    ],
  }),
  component: SettingsPage,
});

const topTabs = [
  "Account",
  "Workspace",
  "Team",
  "Billing",
  "Notifications",
  "Security",
  "Integrations",
  "Preferences",
  "API",
];

const sideNavItems = [
  { id: "profile", icon: User, label: "Profile" },
  { id: "brand", icon: Palette, label: "Brand Settings" },
  { id: "social", icon: Share2, label: "Social Accounts" },
  { id: "defaults", icon: SlidersHorizontal, label: "Default Settings" },
  { id: "content", icon: FileText, label: "Content Preferences" },
  { id: "ai", icon: Sparkles, label: "AI Preferences", tag: "NEW" },
  { id: "import", icon: Import, label: "Import & Export" },
  { id: "recycle", icon: Trash2, label: "Recycle Bin" },
];

function SettingsPage() {
  // --- Global Navigation State ---
  const [activeTab, setActiveTab] = useState("Account");
  const [activeSideNav, setActiveSideNav] = useState("profile");

  // --- Profile State ---
  const [profile, setProfile] = useState({
    fullName: "Tiana Korsen",
    email: "tiana.korsen@creativa.com",
    phone: "+254 712 345 678",
    avatarUrl: "https://i.pravatar.cc/120?img=47",
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editForm, setEditForm] = useState(profile);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // --- Preferences State ---
  const [preferences, setPreferences] = useState({
    postType: "Post",
    platform: "Instagram",
    category: "General",
    visibility: "Public",
    time: "10:00 AM",
    timeZone: "(GMT+03:00) Nairobi, Kenya",
    language: "English (US)",
  });

  // --- Modal States ---
  const [activeModal, setActiveModal] = useState<
    "password" | "timezone" | "language" | "delete" | null
  >(null);
  const [deleteConfirmInput, setDeleteConfirmInput] = useState("");
  const [passwordForm, setPasswordForm] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  // --- Handlers ---
  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfile((prev) => ({ ...prev, avatarUrl: imageUrl }));
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(editForm);
    setIsEditingProfile(false);
  };

  const handlePrefChange = (key: string, value: string) => {
    setPreferences((prev) => ({ ...prev, [key]: value }));
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmInput === "DELETE") {
      alert("Account deletion request submitted.");
      setActiveModal(null);
    }
  };

  // --- Dynamic Main Content View ---
  const renderMainContent = () => {
    if (activeTab === "Account" && activeSideNav === "profile") {
      return (
        <>
          {/* Profile Card */}
          <SectionCard>
            <h2 className="font-display text-lg font-semibold tracking-tight">
              Profile Settings
            </h2>
            <p className="mb-6 text-xs text-muted-foreground">
              Manage your profile information and account details.
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              {/* Avatar Section */}
              <div className="space-y-3">
                <div className="text-sm font-semibold">Profile Photo</div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-16 w-16 ring-2 ring-brand/20">
                    <AvatarImage src={profile.avatarUrl} alt={profile.fullName} />
                    <AvatarFallback>TK</AvatarFallback>
                  </Avatar>
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-sm">{profile.fullName}</span>
                      <Badge className="bg-brand/10 text-brand hover:bg-brand/10 text-[10px]">
                        Creator Pro
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">{profile.email}</div>
                    <div className="text-xs text-muted-foreground">{profile.phone}</div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-2"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="mr-1.5 h-3.5 w-3.5" /> Change Photo
                </Button>
              </div>

              {/* Account Details Form */}
              <div className="space-y-3">
                <div className="text-sm font-semibold">Account Details</div>
                {isEditingProfile ? (
                  <form onSubmit={handleSaveProfile} className="space-y-3">
                    <div>
                      <label className="text-[10px] font-semibold uppercase text-muted-foreground">
                        Full Name
                      </label>
                      <input
                        type="text"
                        value={editForm.fullName}
                        onChange={(e) =>
                          setEditForm({ ...editForm, fullName: e.target.value })
                        }
                        className="mt-1 w-full rounded-md border p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase text-muted-foreground">
                        Email
                      </label>
                      <input
                        type="email"
                        value={editForm.email}
                        onChange={(e) =>
                          setEditForm({ ...editForm, email: e.target.value })
                        }
                        className="mt-1 w-full rounded-md border p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-semibold uppercase text-muted-foreground">
                        Phone
                      </label>
                      <input
                        type="text"
                        value={editForm.phone}
                        onChange={(e) =>
                          setEditForm({ ...editForm, phone: e.target.value })
                        }
                        className="mt-1 w-full rounded-md border p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                        required
                      />
                    </div>
                    <div className="flex gap-2 pt-1">
                      <Button type="submit" size="sm" className="h-8 text-xs">
                        Save Changes
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 text-xs"
                        onClick={() => setIsEditingProfile(false)}
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                ) : (
                  <>
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">Full Name</dt>
                        <dd className="font-medium">{profile.fullName}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">Email Address</dt>
                        <dd className="font-medium">{profile.email}</dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-muted-foreground">Phone Number</dt>
                        <dd className="font-medium">{profile.phone}</dd>
                      </div>
                    </dl>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-2"
                      onClick={() => {
                        setEditForm(profile);
                        setIsEditingProfile(true);
                      }}
                    >
                      Edit Details
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Account Settings List */}
            <div className="mt-6 space-y-4 border-t pt-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-semibold">Password</div>
                  <div className="text-xs text-muted-foreground">
                    Update your password regularly to keep your account secure.
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="shrink-0"
                  onClick={() => setActiveModal("password")}
                >
                  <KeyRound className="mr-1.5 h-3.5 w-3.5" /> Change Password
                </Button>
              </div>

              <div className="flex items-center justify-between gap-4 border-t pt-4">
                <div>
                  <div className="text-sm font-semibold">Time Zone</div>
                  <div className="text-xs text-muted-foreground">
                    Set your time zone for accurate scheduling.
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="shrink-0"
                  onClick={() => setActiveModal("timezone")}
                >
                  <Globe className="mr-1.5 h-3.5 w-3.5" /> {preferences.timeZone}
                  <ChevronDown className="ml-1 h-3.5 w-3.5 opacity-60" />
                </Button>
              </div>

              <div className="flex items-center justify-between gap-4 border-t pt-4">
                <div>
                  <div className="text-sm font-semibold">Language</div>
                  <div className="text-xs text-muted-foreground">
                    Choose your preferred interface language.
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="shrink-0"
                  onClick={() => setActiveModal("language")}
                >
                  <Languages className="mr-1.5 h-3.5 w-3.5" /> {preferences.language}
                  <ChevronDown className="ml-1 h-3.5 w-3.5 opacity-60" />
                </Button>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-destructive/20 bg-destructive/5 p-4">
              <div>
                <div className="text-sm font-semibold text-destructive">
                  Delete Account
                </div>
                <div className="text-xs text-muted-foreground">
                  Once you delete your account, there is no going back.
                </div>
              </div>
              <Button
                variant="destructive"
                size="sm"
                className="shrink-0"
                onClick={() => setActiveModal("delete")}
              >
                <Trash2 className="mr-1.5 h-3.5 w-3.5" /> Delete Account
              </Button>
            </div>
          </SectionCard>

          {/* Quick Preferences Card */}
          <SectionCard title="Quick Preferences">
            <p className="mb-4 text-xs text-muted-foreground">
              Set default preferences for faster content creation and scheduling.
            </p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              <div className="relative flex flex-col justify-between rounded-xl border bg-card p-3 shadow-sm hover:border-brand/40">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Default Post Type
                </label>
                <select
                  value={preferences.postType}
                  onChange={(e) => handlePrefChange("postType", e.target.value)}
                  className="mt-2 w-full cursor-pointer bg-transparent text-sm font-medium focus:outline-none"
                >
                  <option value="Post">Post</option>
                  <option value="Story">Story</option>
                  <option value="Reel">Reel</option>
                  <option value="Carousel">Carousel</option>
                </select>
              </div>

              <div className="relative flex flex-col justify-between rounded-xl border bg-card p-3 shadow-sm hover:border-brand/40">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Default Platform
                </label>
                <select
                  value={preferences.platform}
                  onChange={(e) => handlePrefChange("platform", e.target.value)}
                  className="mt-2 w-full cursor-pointer bg-transparent text-sm font-medium focus:outline-none"
                >
                  <option value="Instagram">Instagram</option>
                  <option value="Facebook">Facebook</option>
                  <option value="TikTok">TikTok</option>
                  <option value="Twitter (X)">Twitter (X)</option>
                  <option value="YouTube">YouTube</option>
                </select>
              </div>

              <div className="relative flex flex-col justify-between rounded-xl border bg-card p-3 shadow-sm hover:border-brand/40">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Default Category
                </label>
                <select
                  value={preferences.category}
                  onChange={(e) => handlePrefChange("category", e.target.value)}
                  className="mt-2 w-full cursor-pointer bg-transparent text-sm font-medium focus:outline-none"
                >
                  <option value="General">General</option>
                  <option value="Promotional">Promotional</option>
                  <option value="Educational">Educational</option>
                  <option value="Entertainment">Entertainment</option>
                </select>
              </div>

              <div className="relative flex flex-col justify-between rounded-xl border bg-card p-3 shadow-sm hover:border-brand/40">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Default Visibility
                </label>
                <select
                  value={preferences.visibility}
                  onChange={(e) => handlePrefChange("visibility", e.target.value)}
                  className="mt-2 w-full cursor-pointer bg-transparent text-sm font-medium focus:outline-none"
                >
                  <option value="Public">Public</option>
                  <option value="Private">Private</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>

              <div className="relative flex flex-col justify-between rounded-xl border bg-card p-3 shadow-sm hover:border-brand/40">
                <label className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Default Time
                </label>
                <select
                  value={preferences.time}
                  onChange={(e) => handlePrefChange("time", e.target.value)}
                  className="mt-2 w-full cursor-pointer bg-transparent text-sm font-medium focus:outline-none"
                >
                  <option value="08:00 AM">08:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="06:00 PM">06:00 PM</option>
                </select>
              </div>
            </div>
          </SectionCard>
        </>
      );
    }

    // Top Tabs Views Mapping
    switch (activeTab) {
      case "Workspace":
        return (
          <SectionCard>
            <div className="flex items-center gap-3 border-b pb-4">
              <Building2 className="h-6 w-6 text-brand" />
              <div>
                <h2 className="font-display text-lg font-semibold">Workspace Settings</h2>
                <p className="text-xs text-muted-foreground">
                  Manage workspace branding, assets, and storage limits.
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-4">
              <div className="flex items-center justify-between border-b pb-3 text-sm">
                <span>Workspace Name</span>
                <span className="font-semibold">Creativa Studio</span>
              </div>
              <div className="flex items-center justify-between border-b pb-3 text-sm">
                <span>Workspace URL</span>
                <span className="font-semibold">creativa.app/studio</span>
              </div>
            </div>
          </SectionCard>
        );
      case "Team":
        return (
          <SectionCard>
            <div className="flex items-center justify-between border-b pb-4">
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6 text-brand" />
                <div>
                  <h2 className="font-display text-lg font-semibold">Team Members</h2>
                  <p className="text-xs text-muted-foreground">
                    Invite collaborators and manage roles.
                  </p>
                </div>
              </div>
              <Button size="sm">+ Invite Member</Button>
            </div>
            <div className="mt-4 space-y-3">
              {[
                ["Tiana Korsen", "Owner", "tiana.korsen@creativa.com"],
                ["Alex Rivera", "Editor", "alex@creativa.com"],
                ["Sarah Chen", "Viewer", "sarah@creativa.com"],
              ].map(([name, role, email]) => (
                <div key={email} className="flex items-center justify-between border-b pb-2 text-sm">
                  <div>
                    <div className="font-medium">{name}</div>
                    <div className="text-xs text-muted-foreground">{email}</div>
                  </div>
                  <Badge variant="outline">{role}</Badge>
                </div>
              ))}
            </div>
          </SectionCard>
        );
      case "Billing":
        return (
          <SectionCard>
            <div className="flex items-center gap-3 border-b pb-4">
              <CreditCard className="h-6 w-6 text-brand" />
              <div>
                <h2 className="font-display text-lg font-semibold">Billing & Invoices</h2>
                <p className="text-xs text-muted-foreground">
                  Manage your subscription, payment methods, and invoices.
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-4">
              <div className="rounded-xl border p-4">
                <div className="font-bold">Current Plan: Creator Pro ($29/mo)</div>
                <div className="text-xs text-muted-foreground mt-1">
                  Renews automatically on June 28, 2025.
                </div>
                <Button size="sm" className="mt-3">Upgrade Plan</Button>
              </div>
            </div>
          </SectionCard>
        );
      case "Notifications":
        return (
          <SectionCard>
            <div className="flex items-center gap-3 border-b pb-4">
              <Bell className="h-6 w-6 text-brand" />
              <div>
                <h2 className="font-display text-lg font-semibold">Notification Settings</h2>
                <p className="text-xs text-muted-foreground">
                  Control email and push alert preferences.
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {["Email digest for weekly stats", "New team member invites", "Post publishing status alerts"].map((label) => (
                <label key={label} className="flex items-center gap-3 text-sm">
                  <input type="checkbox" defaultChecked className="rounded accent-brand" />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </SectionCard>
        );
      case "Security":
        return (
          <SectionCard>
            <div className="flex items-center gap-3 border-b pb-4">
              <ShieldCheck className="h-6 w-6 text-brand" />
              <div>
                <h2 className="font-display text-lg font-semibold">Security Settings</h2>
                <p className="text-xs text-muted-foreground">
                  Two-factor authentication and session controls.
                </p>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between border-b pb-3 text-sm">
              <div>
                <div className="font-semibold">Two-Factor Authentication (2FA)</div>
                <div className="text-xs text-muted-foreground">Add an extra layer of security</div>
              </div>
              <Button variant="outline" size="sm">Enable 2FA</Button>
            </div>
          </SectionCard>
        );
      case "Integrations":
        return (
          <SectionCard>
            <div className="flex items-center gap-3 border-b pb-4">
              <Plug className="h-6 w-6 text-brand" />
              <div>
                <h2 className="font-display text-lg font-semibold">API Integrations</h2>
                <p className="text-xs text-muted-foreground">
                  Connect third-party webhooks and services.
                </p>
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              All 5 primary social channels are currently connected and active.
            </p>
          </SectionCard>
        );
      case "Preferences":
        return (
          <SectionCard>
            <div className="flex items-center gap-3 border-b pb-4">
              <Sliders className="h-6 w-6 text-brand" />
              <div>
                <h2 className="font-display text-lg font-semibold">Workspace Preferences</h2>
                <p className="text-xs text-muted-foreground">
                  System defaults and publishing behaviors.
                </p>
              </div>
            </div>
          </SectionCard>
        );
      case "API":
        return (
          <SectionCard>
            <div className="flex items-center gap-3 border-b pb-4">
              <Code2 className="h-6 w-6 text-brand" />
              <div>
                <h2 className="font-display text-lg font-semibold">Developer API Keys</h2>
                <p className="text-xs text-muted-foreground">
                  Manage personal access tokens for API authorization.
                </p>
              </div>
            </div>
            <div className="mt-4">
              <Button size="sm">Generate New API Key</Button>
            </div>
          </SectionCard>
        );
      default:
        return (
          <SectionCard>
            <div className="p-4 text-center">
              <h3 className="font-semibold">{activeSideNav.toUpperCase()} Settings</h3>
            </div>
          </SectionCard>
        );
    }
  };

  return (
    <AppShell
      icon={<SettingsIcon className="h-5 w-5 text-brand" />}
      title="Settings"
      subtitle="Manage your account, preferences and workspace settings."
      actions={
        <Button variant="outline" asChild>
          <Link to="/">
            <ArrowLeft className="mr-1.5 h-4 w-4" /> Back to Dashboard
          </Link>
        </Button>
      }
    >
      {/* Hidden File Input for Avatar Upload */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handlePhotoUpload}
        accept="image/*"
        className="hidden"
      />

      {/* Top Navigation Tabs */}
      <div className="mb-6 flex overflow-x-auto border-b text-sm scrollbar-none">
        <div className="flex gap-6 min-w-max">
          {topTabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  if (tab === "Account") setActiveSideNav("profile");
                }}
                className={`-mb-px border-b-2 pb-3 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-brand text-brand"
                    : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid gap-6 xl:grid-cols-[220px_minmax(0,1fr)_320px]">
        {/* Left Sidebar */}
        <aside className="w-full">
          <ul className="space-y-1">
            {sideNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === "Account" && activeSideNav === item.id;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveTab("Account");
                      setActiveSideNav(item.id);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? "bg-brand/10 font-semibold text-brand"
                        : "text-foreground hover:bg-accent hover:text-accent-foreground"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.tag && (
                      <Badge className="bg-brand-2/15 text-brand-2 hover:bg-brand-2/15 text-[9px] font-semibold">
                        {item.tag}
                      </Badge>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Dynamic Center Panel */}
        <div className="space-y-6">{renderMainContent()}</div>

        {/* Right Sidebar Widgets */}
        <aside className="space-y-4">
          <SectionCard
            title="Your Plan"
            action={
              <button
                onClick={() => setActiveTab("Billing")}
                className="text-xs font-medium text-brand hover:underline"
              >
                Manage Plan
              </button>
            }
          >
            <div className="rounded-xl border bg-gradient-brand-soft p-4">
              <div className="flex items-center justify-between">
                <div className="font-display text-lg font-bold">Creator Pro</div>
                <Badge className="bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/15 dark:text-emerald-400">
                  Active
                </Badge>
              </div>
              <dl className="mt-3 space-y-2 text-xs">
                {[
                  ["Next billing date", "June 28, 2025"],
                  ["Posts this month", "320 / 1,000"],
                  ["Team members", "5 / 10"],
                ].map(([label, val]) => (
                  <div key={label} className="flex justify-between">
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="font-semibold">{val}</dd>
                  </div>
                ))}
              </dl>
              <Button
                variant="secondary"
                size="sm"
                className="mt-4 w-full bg-card shadow-sm hover:bg-accent"
                onClick={() => setActiveTab("Billing")}
              >
                View Billing Details &rarr;
              </Button>
            </div>
          </SectionCard>

          <SectionCard
            title="Connected Integrations"
            action={
              <button
                onClick={() => setActiveTab("Integrations")}
                className="text-xs font-medium text-brand hover:underline"
              >
                Manage All
              </button>
            }
          >
            <ul className="space-y-2.5 text-sm">
              {["instagram", "facebook", "tiktok", "x", "youtube"].map((platform) => (
                <li key={platform} className="flex items-center gap-2.5">
                  <PlatformIcon platform={platform} className="h-4 w-4 shrink-0" />
                  <span className="flex-1 text-xs font-medium capitalize">
                    {platform === "x" ? "Twitter (X)" : platform}
                  </span>
                  <span className="flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                    <Check className="h-3 w-3" /> Connected
                  </span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard
            title="Workspace Storage"
            action={
              <button
                onClick={() => setActiveTab("Workspace")}
                className="text-xs font-medium text-brand hover:underline"
              >
                View Details
              </button>
            }
          >
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Used</span>
              <span className="font-semibold">
                23.4 GB <span className="font-normal text-muted-foreground">of 100 GB</span>
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full rounded-full bg-gradient-brand transition-all duration-300"
                style={{ width: "23.4%" }}
              />
            </div>
            <div className="mt-1 text-right text-[11px] font-medium text-muted-foreground">
              23%
            </div>
            <Button
              variant="outline"
              size="sm"
              className="mt-3 w-full"
              onClick={() => setActiveTab("Workspace")}
            >
              Manage Storage
            </Button>
          </SectionCard>
        </aside>
      </div>

      {/* --- MODAL DIALOGS --- */}
      {activeModal === "password" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl border bg-card p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4">
              <h3 className="font-display text-base font-semibold">Change Password</h3>
              <button
                onClick={() => setActiveModal(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Password successfully updated!");
                setActiveModal(null);
              }}
              className="space-y-4"
            >
              <div>
                <label className="text-xs font-semibold">Current Password</label>
                <input
                  type="password"
                  required
                  value={passwordForm.current}
                  onChange={(e) =>
                    setPasswordForm({ ...passwordForm, current: e.target.value })
                  }
                  className="mt-1 w-full rounded-md border p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>
              <div>
                <label className="text-xs font-semibold">New Password</label>
                <input
                  type="password"
                  required
                  value={passwordForm.newPass}
                  onChange={(e) =>
                    setPasswordForm({ ...passwordForm, newPass: e.target.value })
                  }
                  className="mt-1 w-full rounded-md border p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>
              <div>
                <label className="text-xs font-semibold">Confirm New Password</label>
                <input
                  type="password"
                  required
                  value={passwordForm.confirm}
                  onChange={(e) =>
                    setPasswordForm({ ...passwordForm, confirm: e.target.value })
                  }
                  className="mt-1 w-full rounded-md border p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setActiveModal(null)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Update Password
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {activeModal === "timezone" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-xl border bg-card p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4">
              <h3 className="font-display text-base font-semibold">Select Time Zone</h3>
              <button
                onClick={() => setActiveModal(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2">
              {[
                "(GMT+03:00) Nairobi, Kenya",
                "(GMT+00:00) London, UTC",
                "(GMT-05:00) Eastern Time (US & Canada)",
                "(GMT-08:00) Pacific Time (US & Canada)",
                "(GMT+09:00) Tokyo, Japan",
              ].map((tz) => (
                <button
                  key={tz}
                  onClick={() => {
                    handlePrefChange("timeZone", tz);
                    setActiveModal(null);
                  }}
                  className={`w-full rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                    preferences.timeZone === tz
                      ? "bg-brand/10 font-semibold text-brand"
                      : "hover:bg-accent"
                  }`}
                >
                  {tz}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeModal === "language" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-xl border bg-card p-6 shadow-xl">
            <div className="flex items-center justify-between pb-4">
              <h3 className="font-display text-base font-semibold">Select Language</h3>
              <button
                onClick={() => setActiveModal(null)}
                className="text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-2">
              {[
                "English (US)",
                "English (UK)",
                "Swahili (Kiswahili)",
                "Spanish (Español)",
                "French (Français)",
                "German (Deutsch)",
              ].map((lang) => (
                <button
                  key={lang}
                  onClick={() => {
                    handlePrefChange("language", lang);
                    setActiveModal(null);
                  }}
                  className={`w-full rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                    preferences.language === lang
                      ? "bg-brand/10 font-semibold text-brand"
                      : "hover:bg-accent"
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeModal === "delete" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl border bg-card p-6 shadow-xl">
            <div className="flex items-center gap-2 text-destructive">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <h3 className="font-display text-base font-bold">Delete Account</h3>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">
              This action is permanent and cannot be undone. All your media, templates, and
              integrations will be permanently wiped.
            </p>
            <p className="mt-4 text-xs font-semibold">
              Type <span className="text-destructive font-bold">DELETE</span> to confirm:
            </p>
            <input
              type="text"
              value={deleteConfirmInput}
              onChange={(e) => setDeleteConfirmInput(e.target.value)}
              placeholder="DELETE"
              className="mt-1 w-full rounded-md border p-2 text-xs focus:outline-none focus:ring-1 focus:ring-destructive"
            />
            <div className="mt-6 flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setDeleteConfirmInput("");
                  setActiveModal(null);
                }}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                size="sm"
                disabled={deleteConfirmInput !== "DELETE"}
                onClick={handleDeleteAccount}
              >
                Confirm Delete
              </Button>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}