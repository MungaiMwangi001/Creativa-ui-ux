import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Calendar,
  FileText,
  Image as ImageIcon,
  MessageSquare,
  Inbox,
  BarChart3,
  Sparkles,
  Zap,
  Settings,
  Plus,
  Rocket,
  ChevronDown,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type NavItem = {
  title: string;
  url: string;
  icon: typeof LayoutDashboard;
  badge?: string;
  tag?: string;
};

const nav: NavItem[] = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Calendar", url: "/calendar", icon: Calendar },
  { title: "Content", url: "/content", icon: FileText },
  { title: "Media", url: "/media", icon: ImageIcon },
  { title: "Conversations", url: "/conversations", icon: MessageSquare, badge: "12" },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "SparklyAI", url: "/sparkly-ai", icon: Sparkles, tag: "New" },
  { title: "Inbox", url: "/inbox", icon: Inbox, badge: "8" },
  { title: "Automation", url: "/automation", icon: Zap },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const currentPath = useRouterState({ select: (r) => r.location.pathname });
  const isActive = (url: string) => (url === "/" ? currentPath === "/" : currentPath.startsWith(url));

  return (
    <Sidebar collapsible="icon" className="border-r">
      <SidebarHeader className="px-4 py-5">
        <Link to="/dashboard" className="flex items-center gap-2.5">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand shadow-glow">
            <span className="font-display text-lg font-bold text-white">C</span>
          </div>
          <span className="font-display text-xl font-bold tracking-tight group-data-[collapsible=icon]:hidden">
            Creativa
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-3">
        <div className="mb-3 px-1 group-data-[collapsible=icon]:hidden">
          <Button
            asChild
            className="w-full justify-between bg-gradient-to-r from-orange to-pink text-white shadow-glow hover:opacity-95"
          >
            <Link to="/create-post">
              <span className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Create Post
              </span>
              <ChevronDown className="h-4 w-4 opacity-80" />
            </Link>
          </Button>
        </div>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {nav.map((item) => {
                const active = isActive(item.url);
                return (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton
                      asChild
                      isActive={active}
                      className="h-10 rounded-xl data-[active=true]:bg-gradient-brand data-[active=true]:text-white data-[active=true]:shadow-glow"
                    >
                      <Link to={item.url} className="flex items-center gap-3">
                        <item.icon className="h-[18px] w-[18px] shrink-0" />
                        <span className="flex-1 text-sm font-medium">{item.title}</span>
                        {item.badge && (
                          <Badge
                            variant="secondary"
                            className={
                              active
                                ? "bg-white/25 text-white hover:bg-white/25"
                                : "bg-muted text-muted-foreground"
                            }
                          >
                            {item.badge}
                          </Badge>
                        )}
                        {item.tag && (
                          <Badge className="bg-brand-2/15 text-brand-2 hover:bg-brand-2/15">
                            {item.tag}
                          </Badge>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="mt-6 px-1 group-data-[collapsible=icon]:hidden">
          <div className="rounded-2xl bg-gradient-brand-soft p-4">
            <div className="mb-1 flex items-center gap-2">
              <span className="font-display text-base font-semibold text-foreground">Upgrade to Pro</span>
              <span>✨</span>
            </div>
            <p className="mb-3 text-xs text-muted-foreground">
              Unlock advanced features, AI insights, priority support and more.
            </p>
            <Button size="sm" className="w-full bg-white text-brand shadow-card hover:bg-white">
              Upgrade Now
              <Rocket className="ml-1 h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </SidebarContent>

      <SidebarFooter className="border-t p-3">
        <Link
          to="/settings/account"
          className="flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-muted/50 group-data-[collapsible=icon]:justify-center"
        >
          <Avatar className="h-9 w-9 ring-2 ring-brand/20">
            <AvatarImage src="https://i.pravatar.cc/80?img=47" alt="Tiana Korsen" />
            <AvatarFallback>TK</AvatarFallback>
          </Avatar>
          <div className="flex-1 group-data-[collapsible=icon]:hidden">
            <div className="text-sm font-semibold">Tiana Korsen</div>
            <div className="text-xs text-muted-foreground">Creator Pro</div>
          </div>
          <ChevronDown className="h-4 w-4 text-muted-foreground group-data-[collapsible=icon]:hidden" />
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}