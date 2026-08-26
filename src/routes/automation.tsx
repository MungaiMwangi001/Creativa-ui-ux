import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  Plus,
  PlayCircle,
  Settings2,
  MoreHorizontal,
  MessageSquare,
  Bell,
  AtSign,
  Clock,
  Tag,
  Send,
  ListChecks,
  Megaphone,
  Trash2,
  Check,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Filter,
  History,
  Layers,
  Wrench,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { StatCard, Sparkline, SectionCard, PlatformIcon } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/automation")({
  head: () => ({
    meta: [
      { title: "Automation — Creativa" },
      { name: "description", content: "Streamline your workflow by automating tasks across your social media." },
    ],
  }),
  component: AutomationPage,
});

interface WorkflowNode {
  id: string;
  type: "Trigger" | "Action" | "Delay" | "Condition";
  title: string;
  body: string;
  color: string;
  icon: React.ElementType;
}

const initialNodes: WorkflowNode[] = [
  { id: "1", type: "Trigger", title: "New Follower", body: "Someone starts following you", color: "from-pink-500 to-amber-500", icon: PlayCircle },
  { id: "2", type: "Action", title: "Send Welcome Message", body: "Send personalized DM with greeting", color: "from-brand to-indigo-500", icon: Send },
  { id: "3", type: "Action", title: "Add Tag", body: "Add tag: VIP New Follower", color: "from-purple-500 to-pink-500", icon: Tag },
  { id: "4", type: "Delay", title: "Wait for 1 day", body: "Delay before next action", color: "from-amber-500 to-orange-500", icon: Clock },
  { id: "5", type: "Action", title: "Send Follow-up Message", body: "Send automated follow-up resource link", color: "from-brand to-cyan-500", icon: Send },
];

export function AutomationPage() {
  const [activeTab, setActiveTab] = useState("Workflows");
  const [nodes, setNodes] = useState<WorkflowNode[]>(initialNodes);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isWorkflowActive, setIsWorkflowActive] = useState(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Canvas Actions
  const handleAddNode = (index: number) => {
    const newNode: WorkflowNode = {
      id: Date.now().toString(),
      type: "Action",
      title: "New Automated Step",
      body: "Configure action parameters",
      color: "from-brand to-emerald-500",
      icon: Send,
    };
    const updated = [...nodes];
    updated.splice(index + 1, 0, newNode);
    setNodes(updated);
    showToast("Added new action step to canvas");
  };

  const handleDeleteNode = (id: string) => {
    if (nodes.length <= 1) {
      showToast("Cannot remove the trigger node!");
      return;
    }
    setNodes(nodes.filter((n) => n.id !== id));
    showToast("Step removed from workflow");
  };

  const handleAppendSidebarItem = (title: string, type: "Trigger" | "Action", icon: React.ElementType) => {
    const newNode: WorkflowNode = {
      id: Date.now().toString(),
      type,
      title,
      body: `Configured for ${title}`,
      color: type === "Trigger" ? "from-pink-500 to-rose-500" : "from-brand to-indigo-500",
      icon,
    };
    setNodes([...nodes, newNode]);
    showToast(`Added ${title} to workflow canvas`);
  };

  return (
    <AppShell
      icon={<Zap className="h-5 w-5 text-brand" />}
      title="Automation"
      subtitle="Streamline your workflow by automating repetitive social media actions."
      actions={
        <Button
          className="bg-brand text-brand-foreground hover:bg-brand/90"
          onClick={() => {
            setNodes([initialNodes[0]]);
            showToast("Created a new blank workflow workspace!");
          }}
        >
          <Plus className="mr-1.5 h-4 w-4" /> New Workflow
        </Button>
      }
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-lg bg-foreground p-3 text-xs text-background shadow-lg transition-all animate-in fade-in slide-in-from-bottom-3">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Navigation Tabs */}
      <div className="mb-6 flex gap-6 border-b text-sm font-medium">
        {["Workflows", "Templates", "Rules", "Integrations", "Logs"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`-mb-px border-b-2 pb-3 transition-colors ${
              activeTab === tab
                ? "border-brand font-semibold text-brand"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {activeTab === "Workflows" && (
        <>
          {/* Stat Cards Row */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={<Zap className="h-4 w-4 text-brand" />}
              label="Active Workflows"
              value="18"
              delta="+20%"
              accent="brand"
              spark={<Sparkline data={[10, 12, 13, 15, 16, 17, 18]} color="var(--brand)" />}
            />
            <StatCard
              icon={<ListChecks className="h-4 w-4 text-info" />}
              label="Tasks Executed"
              value="2,543"
              delta="+28%"
              accent="info"
              spark={<Sparkline data={[1200, 1500, 1800, 2000, 2200, 2400, 2543]} color="oklch(0.7 0.15 235)" />}
            />
            <StatCard
              icon={<Clock className="h-4 w-4 text-emerald-500" />}
              label="Time Saved"
              value="128h"
              delta="+35%"
              accent="success"
              spark={<Sparkline data={[60, 75, 90, 100, 110, 120, 128]} color="oklch(0.72 0.17 155)" />}
            />
            <StatCard
              icon={<Megaphone className="h-4 w-4 text-amber-500" />}
              label="Success Rate"
              value="98.6%"
              delta="+2.4%"
              accent="warning"
              spark={<Sparkline data={[94, 95, 96, 96.5, 97, 98, 98.6]} color="oklch(0.75 0.18 55)" />}
            />
          </div>

          {/* Workflow Canvas & Context Area */}
          <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
            <SectionCard>
              {/* Active Workflow Header Controls */}
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b pb-4">
                <div className="flex items-center gap-3">
                  <PlatformIcon platform="instagram" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold text-sm">Welcome New Instagram Followers</h2>
                      <Badge className={isWorkflowActive ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" : "bg-muted text-muted-foreground"}>
                        {isWorkflowActive ? "Active" : "Paused"}
                      </Badge>
                      <button className="text-muted-foreground hover:text-foreground">
                        <Settings2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Last edited May 14, 2026 at 10:30 AM by Tiana Korsen
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <span>Active</span>
                    <Switch
                      checked={isWorkflowActive}
                      onCheckedChange={(val) => {
                        setIsWorkflowActive(val);
                        showToast(`Workflow ${val ? "activated" : "paused"}`);
                      }}
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="text-xs"
                    onClick={() => showToast("Test run initiated! Check the execution logs.")}
                  >
                    <PlayCircle className="mr-1.5 h-3.5 w-3.5 text-brand" /> Test Workflow
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Builder Grid Layout */}
              <div className="grid gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
                {/* Available Tools Palette */}
                <div className="space-y-4">
                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Triggers
                    </div>
                    <div className="space-y-1.5">
                      {[
                        { icon: MessageSquare, l: "New Follower", p: "Instagram" },
                        { icon: Bell, l: "New Direct Message", p: "Instagram" },
                        { icon: AtSign, l: "Post Mentions", p: "All Platforms" },
                        { icon: MessageSquare, l: "New Comment", p: "All Platforms" },
                        { icon: AtSign, l: "Story Tag", p: "Instagram" },
                      ].map((t) => (
                        <button
                          key={t.l}
                          onClick={() => handleAppendSidebarItem(t.l, "Trigger", t.icon)}
                          className="flex w-full items-center gap-2.5 rounded-lg border bg-card p-2 text-left text-xs transition-all hover:border-brand/40 hover:bg-muted/60"
                        >
                          <t.icon className="h-4 w-4 shrink-0 text-brand" />
                          <div className="min-w-0 flex-1">
                            <div className="truncate font-medium">{t.l}</div>
                            <div className="text-[10px] text-muted-foreground">{t.p}</div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Actions
                    </div>
                    <div className="space-y-1.5">
                      {[
                        { icon: Send, l: "Send DM Message" },
                        { icon: Tag, l: "Add User Tag" },
                        { icon: ListChecks, l: "Create Task" },
                        { icon: Megaphone, l: "Add to Campaign" },
                        { icon: Clock, l: "Delay / Wait" },
                      ].map((a) => (
                        <button
                          key={a.l}
                          onClick={() => handleAppendSidebarItem(a.l, "Action", a.icon)}
                          className="flex w-full items-center gap-2.5 rounded-lg border bg-card p-2 text-left text-xs transition-all hover:border-brand/40 hover:bg-muted/60"
                        >
                          <a.icon className="h-4 w-4 shrink-0 text-brand-2" />
                          <div className="font-medium">{a.l}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Canvas Workspace View */}
                <div className="relative flex flex-col items-center justify-between rounded-xl border bg-gradient-to-b from-muted/30 to-muted/10 p-6 min-h-[500px]">
                  {/* Canvas Nodes Vertical Flow */}
                  <div
                    className="flex w-full flex-col items-center gap-2 transition-transform duration-200"
                    style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
                  >
                    {nodes.map((n, i) => {
                      const Icon = n.icon;

                      return (
                        <div key={n.id} className="flex w-full max-w-md flex-col items-center">
                          <div className="group relative flex w-full items-center gap-3 rounded-xl border bg-card p-3 shadow-sm transition-all hover:shadow-md hover:border-brand/50">
                            <div
                              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${n.color} text-white shadow-sm`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                                {n.type}
                              </div>
                              <div className="font-semibold text-xs text-foreground">{n.title}</div>
                              <div className="text-[11px] text-muted-foreground truncate">{n.body}</div>
                            </div>

                            <button
                              onClick={() => handleDeleteNode(n.id)}
                              className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-muted-foreground hover:text-destructive"
                              title="Delete Step"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          {/* Connector Arrow & Plus Button */}
                          {i < nodes.length - 1 && (
                            <div className="flex flex-col items-center py-1">
                              <div className="h-4 w-px bg-brand/40" />
                              <button
                                onClick={() => handleAddNode(i)}
                                className="flex h-6 w-6 items-center justify-center rounded-full border bg-card text-xs font-bold text-brand shadow-sm transition-transform hover:scale-110 hover:bg-brand hover:text-white"
                                title="Add step here"
                              >
                                +
                              </button>
                              <div className="h-4 w-px bg-brand/40" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Canvas Zoom Toolbar */}
                  <div className="mt-6 flex items-center gap-2 rounded-lg border bg-card px-3 py-1.5 text-xs shadow-sm self-end">
                    <button
                      onClick={() => setZoomLevel((z) => Math.max(70, z - 10))}
                      className="p-1 text-muted-foreground hover:text-foreground"
                    >
                      <ZoomOut className="h-3.5 w-3.5" />
                    </button>
                    <span className="font-mono font-medium text-[11px] w-10 text-center">{zoomLevel}%</span>
                    <button
                      onClick={() => setZoomLevel((z) => Math.min(130, z + 10))}
                      className="p-1 text-muted-foreground hover:text-foreground"
                    >
                      <ZoomIn className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => setZoomLevel(100)}
                      className="ml-1 border-l pl-2 p-1 text-muted-foreground hover:text-foreground"
                      title="Reset Zoom"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </SectionCard>

            {/* Sidebar Overview & Logs */}
            <aside className="space-y-4">
              {/* Ready Templates */}
              <SectionCard
                title="Automation Templates"
                action={<button className="text-xs font-medium text-brand hover:underline">View all</button>}
              >
                <ul className="space-y-3 text-xs">
                  {[
                    { l: "Welcome New Followers", p: "Instagram", grad: "bg-pink-500/15 text-pink-500" },
                    { l: "Thank New Customers", p: "All Platforms", grad: "bg-emerald-500/15 text-emerald-500" },
                    { l: "Auto-Reply to Commenters", p: "All Platforms", grad: "bg-cyan-500/15 text-cyan-500" },
                    { l: "Re-engage Inactive Followers", p: "Instagram", grad: "bg-amber-500/15 text-amber-500" },
                  ].map((t) => (
                    <li key={t.l} className="flex items-center gap-3 rounded-lg p-1.5 transition-colors hover:bg-muted/50">
                      <div className={`flex h-8 w-8 items-center justify-center rounded-lg shrink-0 ${t.grad}`}>
                        <Zap className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-medium">{t.l}</div>
                        <div className="text-[10px] text-muted-foreground">{t.p}</div>
                      </div>
                      <button
                        onClick={() => showToast(`Template "${t.l}" loaded into canvas`)}
                        className="text-xs font-semibold text-brand hover:underline"
                      >
                        Use
                      </button>
                    </li>
                  ))}
                </ul>
              </SectionCard>

              {/* Status Breakdown Chart */}
              <SectionCard title="Automation Overview">
                <div className="flex items-center gap-4">
                  <div className="relative h-24 w-24 shrink-0">
                    <svg viewBox="0 0 40 40" className="h-full w-full -rotate-90">
                      <circle cx="20" cy="20" r="16" fill="none" stroke="var(--brand)" strokeWidth="5" strokeDasharray="67 33" />
                      <circle cx="20" cy="20" r="16" fill="none" stroke="oklch(0.75 0.18 55)" strokeWidth="5" strokeDasharray="17 83" strokeDashoffset="-67" />
                      <circle cx="20" cy="20" r="16" fill="none" stroke="oklch(0.7 0.15 235)" strokeWidth="5" strokeDasharray="11 89" strokeDashoffset="-84" />
                      <circle cx="20" cy="20" r="16" fill="none" stroke="oklch(0.72 0.17 155)" strokeWidth="5" strokeDasharray="5 95" strokeDashoffset="-95" />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="font-bold text-sm">18</div>
                      <div className="text-[9px] text-muted-foreground">Total</div>
                    </div>
                  </div>
                  <ul className="flex-1 space-y-1.5 text-xs">
                    {[
                      ["Active", "12 (67%)", "bg-brand"],
                      ["Paused", "3 (17%)", "bg-amber-500"],
                      ["Draft", "2 (11%)", "bg-cyan-500"],
                      ["Completed", "1 (5%)", "bg-emerald-500"],
                    ].map(([l, v, c]) => (
                      <li key={l} className="flex items-center justify-between">
                        <span className="flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full ${c}`} />
                          {l}
                        </span>
                        <span className="font-medium text-muted-foreground">{v}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionCard>

              {/* Live Activity Feed */}
              <SectionCard
                title="Recent Activity"
                action={<button className="text-xs font-medium text-brand hover:underline">View all</button>}
              >
                <ul className="space-y-3 text-xs">
                  {[
                    { s: "Welcome New Instagram Followers", d: "Executed successfully", t: "2m ago", c: "text-emerald-500" },
                    { s: "Re-engage Inactive Users", d: "Workflow triggered", t: "15m ago", c: "text-cyan-500" },
                    { s: "Thank New Customers", d: "Paused by Tiana", t: "1h ago", c: "text-amber-500" },
                    { s: "Auto Reply Comments", d: "Executed successfully", t: "3h ago", c: "text-emerald-500" },
                  ].map((a, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className={`mt-0.5 text-xs ${a.c}`}>●</span>
                      <div className="flex-1 min-w-0">
                        <div className="font-medium truncate">{a.s}</div>
                        <div className="text-[11px] text-muted-foreground">{a.d}</div>
                      </div>
                      <span className="text-[10px] text-muted-foreground shrink-0">{a.t}</span>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            </aside>
          </div>
        </>
      )}

      {/* Alternative View Tab Placeholders */}
      {activeTab !== "Workflows" && (
        <SectionCard>
          <div className="py-12 text-center">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand/10 text-brand">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-base font-semibold">{activeTab} Workspace</h3>
            <p className="mt-1 text-xs text-muted-foreground max-w-sm mx-auto">
              You are viewing the {activeTab.toLowerCase()} directory for your connected social media channels.
            </p>
            <Button size="sm" className="mt-4" onClick={() => setActiveTab("Workflows")}>
              Back to Workflows Canvas
            </Button>
          </div>
        </SectionCard>
      )}
    </AppShell>
  );
}