"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Moon,
  Sun,
  Menu,
  X,
  ChevronDown,
  Sparkles,
  LayoutTemplate,
  Star,
  BarChart3,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import Logo from "../logo/LogoIcon";
import { useQuery } from "@tanstack/react-query";
import { getUserInfo } from "@/services/auth.service";
import UserDropdown from "../modules/Dashboard/UserDropdown";

const staticLinks = [
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const { data: userInfo, isLoading } = useQuery({
    queryKey: ["auth-user"],
    queryFn: async () => {
      try {
        return await getUserInfo();
      } catch {
        return null;
      }
    },
  });

  const getDynamicDashboardRoute = () => {
    if (!userInfo?.role) return "/dashboard";
    const role = userInfo.role.toUpperCase();
    if (role === "ADMIN") return "/admin/dashboard";
    if (role === "MANAGER") return "/manager/dashboard";
    return "/dashboard";
  };

  const dashboardHref = getDynamicDashboardRoute();

  const productLinks = [
    {
      label: "AI Generation",
      href: "/dashboard/generate",
      icon: Sparkles,
      desc: "A studio for every draft",
    },
    {
      label: "Templates",
      href: "/templates",
      icon: LayoutTemplate,
      desc: "500+ expert starting points",
    },
    {
      label: "Favorites",
      href: `${dashboardHref}/favorites`,
      icon: Star,
      desc: "Keep your best outputs close",
    },
    {
      label: "Dashboard",
      href: dashboardHref,
      icon: BarChart3,
      desc: "Track usage and history",
    },
  ];

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-0 z-50"
    >
      <nav
        className={cn(
          "mx-3 mt-3 flex max-w-7xl items-center justify-between gap-4 border px-4 py-2.5 transition-all duration-300 sm:mx-5 sm:px-5 xl:mx-auto",
          "rounded-2xl",
          scrolled
            ? "border-border/70 bg-background/75 shadow-[0_18px_40px_-28px_color-mix(in_oklch,var(--foreground)_55%,transparent)] backdrop-blur-2xl supports-backdrop-filter:bg-background/60"
            : "border-transparent bg-transparent",
        )}
      >
        {/* Brand */}
        <div className="flex items-center gap-2">
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Logo />
          </motion.div>
        </div>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="group inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] font-medium text-muted-foreground outline-none transition-colors hover:bg-muted/50 hover:text-foreground data-[state=open]:bg-muted/60 data-[state=open]:text-foreground">
                Product
                <ChevronDown className="size-3.5 opacity-70 transition-transform group-data-[state=open]:rotate-180" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="start"
              sideOffset={10}
              className="w-[420px] p-2"
            >
              <div className="grid grid-cols-2 gap-1">
                {productLinks.map(({ label, href, icon: Icon, desc }) => (
                  <DropdownMenuItem key={label} asChild>
                    <Link
                      href={href}
                      className="group/item flex items-start gap-3 rounded-xl p-3"
                    >
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-primary/15 bg-primary/10 text-primary transition-colors group-hover/item:bg-primary/15">
                        <Icon className="size-4" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[13px] font-semibold text-foreground">
                          {label}
                        </span>
                        <span className="mt-0.5 block text-[11px] leading-snug text-muted-foreground">
                          {desc}
                        </span>
                      </span>
                    </Link>
                  </DropdownMenuItem>
                ))}
              </div>
            </DropdownMenuContent>
          </DropdownMenu>

          {staticLinks.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className="rounded-lg px-3 py-2 text-[13px] font-medium text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Actions */}
        <div className="hidden items-center gap-1.5 md:flex">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="rounded-full text-muted-foreground hover:text-foreground"
            aria-label="Toggle theme"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={resolvedTheme}
                initial={{ rotate: -40, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 40, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {resolvedTheme === "dark" ? (
                  <Sun className="size-4" />
                ) : (
                  <Moon className="size-4" />
                )}
              </motion.span>
            </AnimatePresence>
          </Button>

          <AnimatePresence mode="wait" initial={false}>
            {!isLoading && userInfo ? (
              <motion.div
                key="user-dropdown"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.18 }}
              >
                <UserDropdown userInfo={userInfo} />
              </motion.div>
            ) : !isLoading ? (
              <motion.div
                key="auth-buttons"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5"
              >
                <Link href="/login">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-9 px-3 text-[13px] font-medium text-muted-foreground hover:text-foreground"
                  >
                    Sign in
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm" className="h-9 px-4 text-[13px] font-semibold">
                    Start free
                  </Button>
                </Link>
              </motion.div>
            ) : (
              <div className="size-9 animate-pulse rounded-full border border-border/50 bg-muted/40" />
            )}
          </AnimatePresence>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1 md:hidden">
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            className="rounded-full text-muted-foreground"
            aria-label="Toggle theme"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="size-4" />
            ) : (
              <Moon className="size-4" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            onClick={() => setMobileOpen((open) => !open)}
            className="rounded-full text-muted-foreground"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </Button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mx-3 overflow-hidden rounded-2xl border border-border/70 bg-background/95 shadow-2xl backdrop-blur-2xl md:hidden"
          >
            <div className="space-y-1 p-3">
              {productLinks.map(({ label, href, icon: Icon }, index) => (
                <motion.div
                  key={label}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.04, duration: 0.2 }}
                >
                  <Link
                    href={href}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-muted/60"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Icon className="size-4 text-primary" />
                    <span className="text-[13px] font-medium text-foreground">
                      {label}
                    </span>
                  </Link>
                </motion.div>
              ))}

              <div className="my-2 h-px bg-border/60" />

              {staticLinks.map(({ label, href }, index) => (
                <motion.div
                  key={label}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{
                    delay: (productLinks.length + index) * 0.04,
                    duration: 0.2,
                  }}
                >
                  <Link
                    href={href}
                    className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-muted/60"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="text-[13px] font-medium text-foreground">
                      {label}
                    </span>
                  </Link>
                </motion.div>
              ))}

              <div className="mt-2 flex flex-col gap-2 border-t border-border/60 pt-3">
                {!isLoading && userInfo ? (
                  <Link
                    href={dashboardHref}
                    className="w-full"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Button variant="outline" className="h-10 w-full font-semibold">
                      Go to dashboard
                    </Button>
                  </Link>
                ) : !isLoading ? (
                  <div className="flex w-full items-center gap-2">
                    <Link
                      href="/login"
                      className="flex-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      <Button variant="ghost" className="h-10 w-full justify-center">
                        Sign in
                      </Button>
                    </Link>
                    <Link
                      href="/register"
                      className="flex-1"
                      onClick={() => setMobileOpen(false)}
                    >
                      <Button className="h-10 w-full justify-center font-semibold">
                        Start free
                      </Button>
                    </Link>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
