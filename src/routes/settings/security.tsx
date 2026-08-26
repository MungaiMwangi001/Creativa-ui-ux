import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ShieldCheck,
  KeyRound,
  Smartphone,
  Laptop,
  Globe,
  Trash2,
  Check,
  AlertTriangle,
  Lock,
  History,
} from "lucide-react";

import { SectionCard } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/settings/security")({
  head: () => ({
    meta: [
      { title: "Security Settings — Creativa Settings" },
      {
        name: "description",
        content: "Manage passwords, two-factor authentication, and active sessions.",
      },
    ],
  }),
  component: SecuritySettingsPage,
});

interface ActiveSession {
  id: string;
  device: string;
  browser: string;
  location: string;
  ip: string;
  lastActive: string;
  isCurrent: boolean;
}

interface AuditLog {
  id: string;
  event: string;
  device: string;
  timestamp: string;
  status: "Success" | "Warning" | "Failed";
}

export function SecuritySettingsPage() {
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [sessions, setSessions] = useState<ActiveSession[]>([
    {
      id: "sess_1",
      device: "MacBook Pro 16\"",
      browser: "Chrome 126.0",
      location: "Nairobi, Kenya",
      ip: "197.237.12.44",
      lastActive: "Active now",
      isCurrent: true,
    },
    {
      id: "sess_2",
      device: "iPhone 15 Pro",
      browser: "Creativa iOS App",
      location: "Nairobi, Kenya",
      ip: "102.140.222.9",
      lastActive: "2 hours ago",
      isCurrent: false,
    },
    {
      id: "sess_3",
      device: "Windows PC",
      browser: "Firefox 125.0",
      location: "London, UK",
      ip: "82.165.197.1",
      lastActive: "3 days ago",
      isCurrent: false,
    },
  ]);

  const auditLogs: AuditLog[] = [
    {
      id: "log_1",
      event: "Password changed successfully",
      device: "MacBook Pro • Chrome",
      timestamp: "Jul 20, 2026 at 14:22",
      status: "Success",
    },
    {
      id: "log_2",
      event: "New session authenticated",
      device: "iPhone 15 Pro • iOS App",
      timestamp: "Jul 18, 2026 at 09:10",
      status: "Success",
    },
    {
      id: "log_3",
      event: "Failed login attempt (Invalid Password)",
      device: "Unknown Device • Firefox",
      timestamp: "Jul 12, 2026 at 23:45",
      status: "Warning",
    },
  ];

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("New passwords do not match.");
      return;
    }

    setToastMessage("Password updated successfully.");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setIsChangingPassword(false);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleRevokeSession = (id: string) => {
    setSessions(sessions.filter((s) => s.id !== id));
  };

  const handleRevokeAllOtherSessions = () => {
    if (confirm("Are you sure you want to log out of all other active sessions?")) {
      setSessions(sessions.filter((s) => s.isCurrent));
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Header */}
      <SectionCard>
        <div className="flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold tracking-tight">
                Account Security & Authentication
              </h2>
              <p className="text-xs text-muted-foreground">
                Manage credential credentials, 2FA verification, and active login devices.
              </p>
            </div>
          </div>
          <Badge className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-none text-xs">
            Security Status: Strong
          </Badge>
        </div>

        {toastMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-600 dark:text-emerald-400">
            <Check className="h-4 w-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Password Management */}
        <div className="mt-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <KeyRound className="h-4 w-4 text-brand" />
              <div>
                <h3 className="font-semibold text-xs">Account Password</h3>
                <p className="text-[11px] text-muted-foreground">
                  Last changed 9 days ago.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsChangingPassword(!isChangingPassword)}
            >
              {isChangingPassword ? "Cancel" : "Update Password"}
            </Button>
          </div>

          {isChangingPassword && (
            <form onSubmit={handlePasswordSubmit} className="mt-4 rounded-xl border bg-muted/20 p-4 space-y-3">
              <div>
                <label className="text-xs font-semibold">Current Password</label>
                <input
                  type="password"
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  className="mt-1 w-full rounded-md border bg-card p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold">New Password</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="mt-1 w-full rounded-md border bg-card p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Confirm New Password</label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="mt-1 w-full rounded-md border bg-card p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <Button type="submit" size="sm">
                  Save New Password
                </Button>
              </div>
            </form>
          )}
        </div>
      </SectionCard>

      {/* Two-Factor Authentication (2FA) */}
      <SectionCard title="Two-Factor Authentication (2FA)">
        <div className="mt-2 flex flex-col justify-between gap-4 rounded-xl border bg-card p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand/10 text-brand shrink-0">
              <Smartphone className="h-4 w-4" />
            </div>
            <div className="space-y-0.5">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-xs">Authenticator App (TOTP)</h3>
                <Badge variant={mfaEnabled ? "secondary" : "outline"} className={mfaEnabled ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px]" : "text-[10px]"}>
                  {mfaEnabled ? "Configured" : "Disabled"}
                </Badge>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Use an authenticator app (1Password, Google Authenticator) to generate verification codes.
              </p>
            </div>
          </div>

          <Button
            variant={mfaEnabled ? "outline" : "default"}
            size="sm"
            onClick={() => setMfaEnabled(!mfaEnabled)}
          >
            {mfaEnabled ? "Disable 2FA" : "Set Up 2FA"}
          </Button>
        </div>
      </SectionCard>

      {/* Active Login Sessions */}
      <SectionCard>
        <div className="flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-lg font-semibold tracking-tight">Active Sessions</h2>
            <p className="text-xs text-muted-foreground">
              Devices currently signed in to your workspace account.
            </p>
          </div>
          {sessions.length > 1 && (
            <Button
              variant="outline"
              size="sm"
              className="text-xs text-destructive hover:bg-destructive/10"
              onClick={handleRevokeAllOtherSessions}
            >
              Sign Out All Other Devices
            </Button>
          )}
        </div>

        <div className="mt-4 space-y-3">
          {sessions.map((sess) => (
            <div
              key={sess.id}
              className="flex flex-col justify-between gap-4 rounded-xl border bg-card p-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border bg-muted/30 text-muted-foreground">
                  <Laptop className="h-4 w-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold">{sess.device}</span>
                    {sess.isCurrent && (
                      <Badge className="bg-brand text-brand-foreground text-[10px]">
                        Current Session
                      </Badge>
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    {sess.browser} • {sess.location} ({sess.ip})
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t pt-2 sm:border-t-0 sm:pt-0">
                <span className="text-[11px] text-muted-foreground">{sess.lastActive}</span>
                {!sess.isCurrent && (
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 text-xs text-destructive hover:bg-destructive/10"
                    onClick={() => handleRevokeSession(sess.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Security Audit Activity Log */}
      <SectionCard title="Recent Security Activity">
        <div className="mt-2 divide-y">
          {auditLogs.map((log) => (
            <div key={log.id} className="flex items-center justify-between py-3 text-xs">
              <div className="flex items-center gap-3">
                <History className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                <div>
                  <p className="font-medium text-foreground">{log.event}</p>
                  <p className="text-[11px] text-muted-foreground">{log.device}</p>
                </div>
              </div>
              <span className="text-[11px] text-muted-foreground">{log.timestamp}</span>
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}