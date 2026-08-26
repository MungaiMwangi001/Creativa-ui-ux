import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Users,
  UserPlus,
  Mail,
  Shield,
  MoreVertical,
  Trash2,
  Check,
  Clock,
  Send,
  Building,
} from "lucide-react";

import { SectionCard } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const Route = createFileRoute("/settings/team")({
  head: () => ({
    meta: [
      { title: "Team & Permissions — Creativa Settings" },
      {
        name: "description",
        content: "Manage team members, invite collaborators, and assign roles.",
      },
    ],
  }),
  component: TeamSettingsPage,
});

type Role = "Owner" | "Admin" | "Editor" | "Viewer";

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarUrl?: string;
  status: "Active" | "Pending";
  joinedDate: string;
}

export function TeamSettingsPage() {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState<Role>("Editor");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [members, setMembers] = useState<TeamMember[]>([
    {
      id: "mem_1",
      name: "Alex Morgan",
      email: "alex@creativa.app",
      role: "Owner",
      status: "Active",
      joinedDate: "Jan 15, 2025",
    },
    {
      id: "mem_2",
      name: "Sarah Chen",
      email: "sarah.c@creativa.app",
      role: "Admin",
      status: "Active",
      joinedDate: "Mar 02, 2025",
    },
    {
      id: "mem_3",
      name: "Marcus Vance",
      email: "marcus@creativa.app",
      role: "Editor",
      status: "Active",
      joinedDate: "Nov 10, 2025",
    },
    {
      id: "mem_4",
      name: "Elena Rostova",
      email: "elena.design@gmail.com",
      role: "Viewer",
      status: "Pending",
      joinedDate: "Invited 2 days ago",
    },
  ]);

  const handleRoleChange = (id: string, newRole: Role) => {
    setMembers(
      members.map((m) => (m.id === id ? { ...m, role: newRole } : m))
    );
  };

  const handleRemoveMember = (id: string) => {
    const member = members.find((m) => m.id === id);
    if (member?.role === "Owner") {
      alert("Workspace owner cannot be removed.");
      return;
    }
    if (confirm(`Are you sure you want to remove ${member?.name || member?.email} from the workspace?`)) {
      setMembers(members.filter((m) => m.id !== id));
    }
  };

  const handleSendInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteEmail.trim()) return;

    const newMember: TeamMember = {
      id: `mem_${Date.now()}`,
      name: inviteEmail.split("@")[0],
      email: inviteEmail,
      role: inviteRole,
      status: "Pending",
      joinedDate: "Invited just now",
    };

    setMembers([...members, newMember]);
    setInviteEmail("");
    setIsInviteModalOpen(false);
    setToastMessage(`Invitation sent to ${inviteEmail}`);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const getRoleBadgeVariant = (role: Role) => {
    switch (role) {
      case "Owner":
        return "bg-brand/10 text-brand border-none";
      case "Admin":
        return "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-none";
      case "Editor":
        return "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-none";
      case "Viewer":
        return "bg-muted text-muted-foreground border-none";
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Overview Card */}
      <SectionCard>
        <div className="flex flex-col justify-between gap-4 border-b pb-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold tracking-tight">
                Team Members & Access
              </h2>
              <p className="text-xs text-muted-foreground">
                Manage workspace collaborators and assign role permissions.
              </p>
            </div>
          </div>
          <Button size="sm" onClick={() => setIsInviteModalOpen(true)}>
            <UserPlus className="mr-1.5 h-3.5 w-3.5" /> Invite Member
          </Button>
        </div>

        {toastMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-xs text-emerald-600 dark:text-emerald-400">
            <Check className="h-4 w-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* Seat Usage Overview */}
        <div className="mt-6 flex items-center justify-between rounded-xl border bg-muted/20 p-4">
          <div className="flex items-center gap-3">
            <Building className="h-4 w-4 text-muted-foreground" />
            <div className="text-xs">
              <span className="font-semibold text-foreground">Workspace Seat Quota</span>
              <p className="text-[11px] text-muted-foreground">
                4 of 10 seats currently occupied on Pro Plan.
              </p>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs font-mono">
            4 / 10 Used
          </Badge>
        </div>

        {/* Team Members List */}
        <div className="mt-6 space-y-3">
          {members.map((member) => (
            <div
              key={member.id}
              className="flex flex-col justify-between gap-4 rounded-xl border bg-card p-4 transition-all hover:border-brand/40 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 font-semibold text-brand text-xs">
                  {member.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold">{member.name}</span>
                    {member.status === "Pending" && (
                      <Badge variant="outline" className="text-[10px] text-amber-500 border-amber-500/30">
                        <Clock className="mr-1 h-2.5 w-2.5" /> Pending
                      </Badge>
                    )}
                  </div>
                  <p className="text-[11px] text-muted-foreground">{member.email}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t pt-2 sm:border-t-0 sm:pt-0">
                <div className="flex items-center gap-2">
                  {member.role === "Owner" ? (
                    <Badge className={getRoleBadgeVariant(member.role)}>
                      Workspace Owner
                    </Badge>
                  ) : (
                    <select
                      value={member.role}
                      onChange={(e) => handleRoleChange(member.id, e.target.value as Role)}
                      className="cursor-pointer rounded-md border bg-card p-1 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Editor">Editor</option>
                      <option value="Viewer">Viewer</option>
                    </select>
                  )}
                </div>

                <div className="flex items-center gap-1">
                  {member.status === "Pending" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 text-xs text-brand"
                      onClick={() => {
                        setToastMessage(`Invitation resent to ${member.email}`);
                        setTimeout(() => setToastMessage(null), 3000);
                      }}
                    >
                      <Send className="mr-1 h-3 w-3" /> Resend
                    </Button>
                  )}
                  {member.role !== "Owner" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 text-xs text-destructive hover:bg-destructive/10"
                      onClick={() => handleRemoveMember(member.id)}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* Role Definitions Breakdown */}
      <SectionCard title="Role Permissions Reference">
        <div className="mt-2 grid gap-3 sm:grid-cols-3 text-xs">
          <div className="rounded-xl border bg-card p-3 space-y-1">
            <span className="font-semibold text-purple-600 dark:text-purple-400">Admin</span>
            <p className="text-[11px] text-muted-foreground">
              Full access to workspace settings, billing, API keys, and team invites.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-3 space-y-1">
            <span className="font-semibold text-blue-600 dark:text-blue-400">Editor</span>
            <p className="text-[11px] text-muted-foreground">
              Can create, edit, schedule, and publish campaigns and media assets.
            </p>
          </div>
          <div className="rounded-xl border bg-card p-3 space-y-1">
            <span className="font-semibold text-muted-foreground">Viewer</span>
            <p className="text-[11px] text-muted-foreground">
              Read-only access to view campaign performance, drafts, and analytics reports.
            </p>
          </div>
        </div>
      </SectionCard>

      {/* --- INVITE MEMBER MODAL --- */}
      {isInviteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-xl border bg-card p-6 shadow-xl">
            <h3 className="font-display text-base font-semibold">Invite Collaborator</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              An invitation link will be sent to their email address.
            </p>

            <form onSubmit={handleSendInvite} className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-semibold">Email Address</label>
                <input
                  type="email"
                  placeholder="colleague@company.com"
                  required
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="mt-1 w-full rounded-md border bg-card p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>

              <div>
                <label className="text-xs font-semibold">Assign Role</label>
                <select
                  value={inviteRole}
                  onChange={(e) => setInviteRole(e.target.value as Role)}
                  className="mt-1 w-full cursor-pointer rounded-md border bg-card p-2 text-xs focus:outline-none focus:ring-1 focus:ring-brand"
                >
                  <option value="Admin">Admin — Full Administrative Access</option>
                  <option value="Editor">Editor — Content Creation & Publishing</option>
                  <option value="Viewer">Viewer — Read-Only Access</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setIsInviteModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" size="sm">
                  Send Invitation
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}