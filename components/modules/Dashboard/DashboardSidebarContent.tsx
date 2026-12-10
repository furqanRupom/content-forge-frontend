"use client";

import Logo from "@/components/logo/LogoIcon";
import { ScrollArea } from "@/components/ui/scroll-area";
import { getIconComponent } from "@/lib/iconMapper";
import { cn } from "@/lib/utils";
import { NavSection } from "@/types/dashboard.types";
import { UserInfo } from "@/types/user.types";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface DashboardSidebarContentProps {
  userInfo: UserInfo | null;
  navItems: NavSection[];
  dashboardHome: string;
}

const DashboardSidebarContent = ({
  dashboardHome,
  navItems,
  userInfo,
}: DashboardSidebarContentProps) => {
  const pathname = usePathname();

  return (
    <aside className="relative hidden h-full w-[264px] shrink-0 flex-col overflow-hidden border-r border-border/60 bg-sidebar/70 backdrop-blur-2xl md:flex">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(20rem_12rem_at_50%_-20%,color-mix(in_oklch,var(--primary)_12%,transparent),transparent)]" />

      {/* Brand */}
      <div className="relative flex h-16 shrink-0 items-center border-b border-border/60 px-5">
        <Link href="/" className="transition-opacity hover:opacity-85">
          <Logo />
        </Link>
      </div>

      {/* Navigation */}
      <ScrollArea className="relative flex-1 px-3 py-5">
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
                  const isActive =
                    pathname === item.href ||
                    (item.href !== dashboardHome && pathname.startsWith(`${item.href}/`));
                  const Icon = getIconComponent(item.icon);

                  return (
                    <Link
                      href={item.href}
                      key={id}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-[12.5px] font-medium transition-all duration-200",
                        isActive
                          ? "bg-primary/12 text-primary shadow-[inset_0_1px_0_0_color-mix(in_oklch,var(--primary-foreground)_10%,transparent)] ring-1 ring-primary/15"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                      )}
                    >
                      {isActive && (
                        <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-primary" />
                      )}
                      <Icon
                        className={cn(
                          "size-4 shrink-0 transition-colors",
                          isActive ? "text-primary" : "text-muted-foreground/80 group-hover:text-foreground",
                        )}
                      />
                      <span className="truncate">{item.title}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>

      {/* Identity footer */}
      <div className="relative shrink-0 border-t border-border/60 p-3">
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

            <span className="size-2 shrink-0 rounded-full bg-emerald-500 shadow-[0_0_0_3px_color-mix(in_oklch,oklch(0.7_0.17_150)_20%,transparent)]" />
          </div>
        </div>
      </div>
    </aside>
  );
};

export default DashboardSidebarContent;
