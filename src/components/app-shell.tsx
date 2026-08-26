import type { ReactNode } from "react";
import { useState } from "react";
import { Bell, Search, Command } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";

type AppShellProps = {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
};

const initialNotifications = [
  { id: 1, text: "Sarah Johnson commented on your post", time: "2m", read: false },
  { id: 2, text: "Your scheduled post to Instagram just went live", time: "1h", read: false },
  { id: 3, text: "Weekly analytics report is ready", time: "3h", read: false },
];

export function AppShell({ icon, title, subtitle, actions, children }: AppShellProps) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [searchTerm, setSearchTerm] = useState("");

  const unreadCount = notifications.filter((n) => !n.read).length;

  function markAllNotificationsRead() {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-gradient-surface">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-border/60 bg-background/70 px-4 py-3 backdrop-blur-xl lg:px-6">
            <SidebarTrigger className="shrink-0" />
            <div className="flex min-w-0 flex-1 items-center gap-4">
              <div className="flex min-w-0 items-center gap-3">
                {icon && (
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    {icon}
                  </div>
                )}
                <div className="min-w-0">
                  <h1 className="truncate font-display text-xl font-bold leading-tight sm:text-2xl">
                    {title}
                  </h1>
                  {subtitle && (
                    <p className="hidden truncate text-sm text-muted-foreground sm:block">
                      {subtitle}
                    </p>
                  )}
                </div>
              </div>
              <div className="ml-auto hidden max-w-md flex-1 md:block">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="search"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search anything..."
                    className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-14 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                  />
                  <kbd className="pointer-events-none absolute right-2.5 top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-md border border-border bg-muted px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                    <Command className="h-3 w-3" /> K
                  </kbd>
                </div>
              </div>
              <div className="ml-auto flex items-center gap-2 md:ml-0">
                {actions}
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" size="icon" className="relative rounded-full">
                      <Bell className="h-4 w-4" />
                      {unreadCount > 0 && (
                        <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold text-destructive-foreground">
                          {unreadCount}
                        </span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent align="end" className="w-80 p-0">
                    <div className="flex items-center justify-between border-b p-3">
                      <span className="text-sm font-semibold">Notifications</span>
                      <button onClick={markAllNotificationsRead} className="text-xs text-brand">
                        Mark all as read
                      </button>
                    </div>
                    <ul className="max-h-72 overflow-y-auto">
                      {notifications.map((n) => (
                        <li key={n.id} className={`border-b p-3 text-xs last:border-0 ${n.read ? "text-muted-foreground" : "font-medium"}`}>
                          <div>{n.text}</div>
                          <div className="mt-1 text-[10px] text-muted-foreground">{n.time} ago</div>
                        </li>
                      ))}
                    </ul>
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </header>
          <main className="flex-1 px-4 py-6 lg:px-8">{children}</main>
        </div>
      </div>
    </SidebarProvider>
  );
}