"use client";

import { ScrollArea } from "@/components/ui/scroll-area";
import { SheetTitle } from "@/components/ui/sheet";
import { getIconComponent } from "@/lib/iconMapper";
import { cn } from "@/lib/utils";
import { NavSection } from "@/types/dashboard.types";
import { UserInfo } from "@/types/user.types";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface DashboardMobileSidebarProps {
  userInfo: UserInfo;
  navItems: NavSection[];
  dashboardHome: string;
}

const DashboardMobileSidebar = ({
  navItems,
  userInfo,
}: DashboardMobileSidebarProps) => {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col overflow-hidden bg-sidebar">
      <div className="flex h-16 shrink-0 items-center border-b border-border/60 px-5">
        <Link href="/" className="flex items-center gap-2 tracking-tight">
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm">
            <span className="text-xs font-black">C</span>
          </div>
          <span className="text-base font-semibold tracking-tight text-foreground">
            Content<span className="text-primary">Forge</span>
          </span>
        </Link>
      </div>

      <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

      <ScrollArea className="flex-1 px-3 py-5">
        <nav className="space-y-6">
          {navItems.map((section, sectionId) => (
            <div key={sectionId}>
              {section.title && (
                <h4 className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
                  {section.title}
                </h4>
              )}

              <div className="space-y-1">
                {section.items.map((item, id) => {
                  const isActive = pathname === item.href;
                  const Icon = getIconComponent(item.icon);

                  return (
                    <Link
                      href={item.href}
                      key={id}
                      className={cn(
                        "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12.5px] font-medium transition-all",
                        isActive
                          ? "bg-primary/12 text-primary ring-1 ring-primary/15"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                      )}
                    >
                      {isActive && (
                        <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-primary" />
                      )}
                      <Icon className="size-4 shrink-0" />
                      <span className="flex-1 truncate">{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>

      <div className="shrink-0 border-t border-border/60 p-3">
        <div className="rounded-xl border border-border/50 bg-muted/25 p-3">
          <div className="flex items-center gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/20 bg-primary/10">
              <span className="text-xs font-bold text-primary">
                {userInfo?.name?.charAt(0).toUpperCase() || "U"}
              </span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold leading-none text-foreground">
                {userInfo?.name || "Workspace User"}
              </p>
              <p className="mt-1 truncate text-[10px] font-medium capitalize leading-none tracking-wide text-muted-foreground">
                {userInfo?.role
                  ? userInfo.role.toLowerCase().replace("_", " ")
                  : "Access Role"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardMobileSidebar;
