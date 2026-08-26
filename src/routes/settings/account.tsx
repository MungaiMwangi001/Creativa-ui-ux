import { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  Pencil,
  Upload,
  Lock,
  Globe,
  Trash2,
  ArrowRight,
  CheckCircle2,
  Crown,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Clock,
  Eye,
  Layers,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

export const Route = createFileRoute("/settings/account")({
  component: ProfileAccountPage,
});

export function ProfileAccountPage() {
  const navigate = useNavigate();

  // State controls for form selectors
  const [timeZone, setTimeZone] = useState("(GMT+03:00) Nairobi, Kenya");
  const [language, setLanguage] = useState("English (US)");
  const [defaultPlatform, setDefaultPlatform] = useState("Instagram");
  const [defaultCategory, setDefaultCategory] = useState("");
  const [defaultVisibility, setDefaultVisibility] = useState("Public");
  const [defaultTime, setDefaultTime] = useState("10:00 AM");

  const handleDeleteAccount = () => {
    if (
      confirm(
        "Are you sure you want to delete your account? Once you delete your account, there is no going back."
      )
    ) {
      alert("Account deletion request initiated.");
    }
  };

  return (
    <div className="space-y-6 text-foreground">
      {/* HEADER TITLE */}
      <div>
        <h1 className="text-xl font-bold tracking-tight">Profile Settings</h1>
        <p className="text-xs text-muted-foreground">
          Manage your profile information and account details.
        </p>
      </div>

      {/* MAIN TWO-COLUMN GRID */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* LEFT COLUMN: Main Account Settings (8 cols) */}
        <div className="space-y-4 xl:col-span-8">
          {/* PROFILE PHOTO & ACCOUNT DETAILS CARD */}
          <div className="grid gap-4 rounded-2xl border bg-card p-5 shadow-xs sm:grid-cols-2">
            {/* Profile Photo Sub-section */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-foreground">
                Profile Photo
              </h3>
              <div className="flex items-center gap-3">
                <div className="relative h-14 w-14 shrink-0">
                  <Avatar className="h-full w-full">
                    <AvatarImage src="https://i.pravatar.cc/300?img=47" alt="Tiana Korsen" />
                    <AvatarFallback>TK</AvatarFallback>
                  </Avatar>
                  <label
                    htmlFor="avatar-edit"
                    className="absolute -bottom-1 -right-1 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xs hover:scale-105"
                  >
                    <Pencil className="h-2.5 w-2.5" />
                    <input id="avatar-edit" type="file" accept="image/*" className="sr-only" />
                  </label>
                </div>
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-sm text-foreground">Tiana Korsen</span>
                    <Badge className="bg-primary/10 text-primary border-none text-[10px] px-1.5 py-0 font-medium">
                      Creator Pro
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground">tiana.korsen@creativa.com</p>
                  <p className="text-[11px] text-muted-foreground">+254 712 345 678</p>
                </div>
              </div>
              <label htmlFor="change-photo-btn" className="inline-block pt-1">
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="h-8 text-xs font-medium gap-1.5 cursor-pointer"
                >
                  <span>
                    <Upload className="h-3.5 w-3.5" /> Change Photo
                    <input id="change-photo-btn" type="file" accept="image/*" className="sr-only" />
                  </span>
                </Button>
              </label>
            </div>

            {/* Account Details Sub-section */}
            <div className="space-y-3 border-t pt-4 sm:border-l sm:border-t-0 sm:pl-4 sm:pt-0">
              <h3 className="text-xs font-semibold text-foreground">
                Account Details
              </h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center py-0.5">
                  <span className="text-muted-foreground">Full Name</span>
                  <span className="font-semibold text-foreground">Tiana Korsen</span>
                </div>
                <div className="flex justify-between items-center py-0.5">
                  <span className="text-muted-foreground">Email Address</span>
                  <span className="font-semibold text-foreground">tiana.korsen@creativa.com</span>
                </div>
                <div className="flex justify-between items-center py-0.5">
                  <span className="text-muted-foreground">Phone Number</span>
                  <span className="font-semibold text-foreground">+254 712 345 678</span>
                </div>
              </div>
              <div className="pt-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate({ to: "/settings/preferences" })}
                  className="h-8 text-xs font-medium gap-1.5"
                >
                  <Pencil className="h-3.5 w-3.5" /> Edit Details
                </Button>
              </div>
            </div>
          </div>

          {/* PASSWORD CARD */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border bg-card p-5 shadow-xs">
            <div>
              <h3 className="text-xs font-semibold text-foreground">Password</h3>
              <p className="text-[11px] text-muted-foreground">
                Update your password regularly to keep your account secure.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              asChild
              className="h-8 text-xs font-medium gap-1.5 shrink-0"
            >
              <Link to="/settings/security">
                <Lock className="h-3.5 w-3.5 text-primary" /> Change Password
              </Link>
            </Button>
          </div>

          {/* TIME ZONE CARD */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border bg-card p-5 shadow-xs">
            <div>
              <h3 className="text-xs font-semibold text-foreground">Time Zone</h3>
              <p className="text-[11px] text-muted-foreground">
                Set your time zone for accurate scheduling and analytics.
              </p>
            </div>
            <div className="relative shrink-0">
              <Globe className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
              <select
                value={timeZone}
                onChange={(e) => setTimeZone(e.target.value)}
                className="h-8 rounded-lg border bg-background pl-8 pr-3 text-xs font-medium text-foreground shadow-xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option>(GMT+03:00) Nairobi, Kenya</option>
                <option>(GMT+00:00) London, UTC</option>
                <option>(GMT-05:00) New York, EST</option>
                <option>(GMT-08:00) Los Angeles, PST</option>
              </select>
            </div>
          </div>

          {/* LANGUAGE CARD */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border bg-card p-5 shadow-xs">
            <div>
              <h3 className="text-xs font-semibold text-foreground">Language</h3>
              <p className="text-[11px] text-muted-foreground">
                Choose your preferred language.
              </p>
            </div>
            <div className="relative shrink-0">
              <Globe className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground pointer-events-none" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="h-8 rounded-lg border bg-background pl-8 pr-3 text-xs font-medium text-foreground shadow-xs cursor-pointer focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option>English (US)</option>
                <option>English (UK)</option>
                <option>French</option>
                <option>Swahili</option>
                <option>Spanish</option>
              </select>
            </div>
          </div>

          {/* DELETE ACCOUNT CARD */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border bg-card p-5 shadow-xs border-destructive/20">
            <div>
              <h3 className="text-xs font-semibold text-destructive">
                Delete Account
              </h3>
              <p className="text-[11px] text-muted-foreground">
                Once you delete your account, there is no going back.
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleDeleteAccount}
              className="h-8 text-xs font-medium gap-1.5 border-destructive/30 text-destructive hover:bg-destructive hover:text-white shrink-0"
            >
              <Trash2 className="h-3.5 w-3.5" /> Delete Account
            </Button>
          </div>

          {/* DEFAULTS & SCHEDULING ROW */}
          <div className="grid gap-3 sm:grid-cols-4 pt-2">
            <div className="rounded-xl border bg-card p-3 shadow-xs space-y-1">
              <span className="text-[10px] text-muted-foreground font-medium">Platform</span>
              <select
                value={defaultPlatform}
                onChange={(e) => setDefaultPlatform(e.target.value)}
                className="w-full bg-transparent text-xs font-semibold text-foreground focus:outline-none cursor-pointer"
              >
                <option>Instagram</option>
                <option>TikTok</option>
                <option>YouTube</option>
              </select>
            </div>

            <div className="rounded-xl border bg-card p-3 shadow-xs space-y-1">
              <span className="text-[10px] text-muted-foreground font-medium">Default Category</span>
              <select
                value={defaultCategory}
                onChange={(e) => setDefaultCategory(e.target.value)}
                className="w-full bg-transparent text-xs font-semibold text-foreground focus:outline-none cursor-pointer"
              >
                <option value="">Select category</option>
                <option value="marketing">Marketing</option>
                <option value="lifestyle">Lifestyle</option>
                <option value="education">Education</option>
              </select>
            </div>

            <div className="rounded-xl border bg-card p-3 shadow-xs space-y-1">
              <span className="text-[10px] text-muted-foreground font-medium">Default Visibility</span>
              <div className="flex items-center gap-1.5">
                <Globe className="h-3.5 w-3.5 text-primary" />
                <select
                  value={defaultVisibility}
                  onChange={(e) => setDefaultVisibility(e.target.value)}
                  className="w-full bg-transparent text-xs font-semibold text-foreground focus:outline-none cursor-pointer"
                >
                  <option>Public</option>
                  <option>Private</option>
                  <option>Unlisted</option>
                </select>
              </div>
            </div>

            <div className="rounded-xl border bg-card p-3 shadow-xs space-y-1">
              <span className="text-[10px] text-muted-foreground font-medium">Default Time</span>
              <div className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-primary" />
                <select
                  value={defaultTime}
                  onChange={(e) => setDefaultTime(e.target.value)}
                  className="w-full bg-transparent text-xs font-semibold text-foreground focus:outline-none cursor-pointer"
                >
                  <option>10:00 AM</option>
                  <option>12:00 PM</option>
                  <option>06:00 PM</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Plan, Connected Integrations, Storage (4 cols) */}
        <div className="space-y-4 xl:col-span-4">
          {/* YOUR PLAN CARD */}
          <div className="rounded-2xl border bg-gradient-to-br from-violet-50/50 via-card to-purple-50/30 dark:from-purple-950/10 dark:to-card p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-foreground">Your Plan</h3>
              <Link
                to="/settings/billing"
                className="text-[11px] font-semibold text-primary hover:underline"
              >
                Manage Plan
              </Link>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-base text-primary">Creator Pro</span>
                <Crown className="h-4 w-4 text-amber-500 fill-amber-500" />
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-none text-[10px] px-2 py-0.5">
                Active
              </Badge>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>Next billing date</span>
                <span className="font-semibold text-foreground">June 28, 2025</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Posts this month</span>
                <span className="font-semibold text-foreground">320 / 1,000</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Team members</span>
                <span className="font-semibold text-foreground">5 / 10</span>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              asChild
              className="w-full text-xs font-semibold h-8 bg-card gap-1 text-primary hover:text-primary"
            >
              <Link to="/settings/billing">
                View Billing Details <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>

          {/* CONNECTED INTEGRATIONS CARD */}
          <div className="rounded-2xl border bg-card p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-foreground">
                Connected Integrations
              </h3>
              <Link
                to="/settings/integrations"
                className="text-[11px] font-semibold text-primary hover:underline"
              >
                Manage All
              </Link>
            </div>

            <div className="space-y-2.5">
              {[
                { name: "Instagram", icon: Instagram, color: "text-pink-500" },
                { name: "Facebook Page", icon: Facebook, color: "text-blue-600" },
                { name: "TikTok", icon: Layers, color: "text-foreground" },
                { name: "Twitter (X)", icon: Twitter, color: "text-foreground" },
                { name: "YouTube", icon: Youtube, color: "text-red-500" },
              ].map((social) => {
                const Icon = social.icon;
                return (
                  <div
                    key={social.name}
                    className="flex items-center justify-between py-1 text-xs"
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className={`h-4 w-4 ${social.color}`} />
                      <span className="font-medium text-foreground">{social.name}</span>
                    </div>
                    <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 text-[11px] font-medium">
                      <span>Connected</span>
                      <CheckCircle2 className="h-3.5 w-3.5 fill-emerald-500 text-white" />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2">
              <Button
                variant="outline"
                size="sm"
                asChild
                className="w-full text-xs font-semibold h-8 gap-1 text-primary hover:text-primary"
              >
                <Link to="/settings/integrations">
                  View All Integrations <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* WORKSPACE STORAGE CARD */}
          <div className="rounded-2xl border bg-card p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold text-foreground">
                Workspace Storage
              </h3>
              <Link
                to="/settings/workspace"
                className="text-[11px] font-semibold text-primary hover:underline"
              >
                View Details
              </Link>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] text-muted-foreground">Used</span>
              <div className="flex items-baseline justify-between">
                <span className="text-xl font-bold text-foreground">23.4 GB</span>
                <span className="text-xs text-muted-foreground">of 100 GB</span>
              </div>
              <Progress value={23.4} className="h-2 bg-muted [&>div]:bg-primary" />
              <div className="text-right text-[10px] font-medium text-muted-foreground">
                23%
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              asChild
              className="w-full text-xs font-semibold h-8 text-primary hover:text-primary mt-1"
            >
              <Link to="/settings/workspace">Manage Storage</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}