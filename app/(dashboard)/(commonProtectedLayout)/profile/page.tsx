import { getUserInfo } from "@/services/auth.service";
import type { Metadata } from "next";
import {
  Calendar,
  Shield,
  ShieldCheck,
  User,
  Sparkles,
  Clock,
  Database,
  Activity,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = {
  title: "My Profile",
  description: "View and manage your personal profile details on Content Forge AI",
};

export default async function ProfilePage() {
  const user = await getUserInfo();

  const nameFallbackChar = user?.name ? user.name.trim().charAt(0).toUpperCase() : "U";

  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  return (
    <main className="animate-page-in space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border/50 pb-5 md:flex-row md:items-end">
        <div className="space-y-1.5">
          <span className="eyebrow">
            <User className="size-3" />
            Account
          </span>
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
            Personal <span className="font-serif italic text-primary">profile</span>
          </h1>
          <p className="text-[13px] text-muted-foreground">
            Overview of your account identity, personal details, and registration logs.
          </p>
        </div>
        <Badge
          variant="outline"
          className="w-fit rounded-full border-primary/20 bg-primary/10 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-primary"
        >
          {user?.status || "INACTIVE"}
        </Badge>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Identity panel */}
        <div className="space-y-6 lg:col-span-1">
          <div className="glass-soft relative overflow-hidden rounded-2xl p-6 text-center">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <div className="mb-4 flex justify-center">
              <Avatar className="size-20 rounded-2xl border border-border/70 bg-muted/20 p-1 shadow-sm">
                {user?.image ? (
                  <AvatarImage
                    src={user.image}
                    alt={user?.name || "User avatar"}
                    className="rounded-xl object-cover"
                  />
                ) : null}
                <AvatarFallback className="flex size-full items-center justify-center rounded-xl bg-primary/12 text-2xl font-bold text-primary">
                  {nameFallbackChar}
                </AvatarFallback>
              </Avatar>
            </div>

            <h2 className="truncate text-base font-semibold capitalize tracking-tight text-foreground">
              {user?.name || "Anonymous identity"}
            </h2>
            <p className="mt-1 truncate font-mono text-[11px] text-muted-foreground">
              ID: {user?.id}
            </p>

            <Separator className="my-4 bg-border/50" />

            <div className="flex flex-col gap-2.5 text-left text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <Shield className="size-3.5" /> Account role
                </span>
                <span className="rounded-md border border-primary/15 bg-primary/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-primary">
                  {user?.role || "USER"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                  <Calendar className="size-3.5" /> Member since
                </span>
                <span className="font-medium text-foreground">{memberSince}</span>
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <div className="rounded-2xl border border-border/60 bg-card/50 p-5 backdrop-blur-xl">
            <h3 className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <Activity className="size-3.5 text-primary" /> Activity overview
            </h3>
            <div className="grid grid-cols-2 gap-3 pt-3">
              <div className="rounded-xl border border-border/50 bg-muted/20 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  Tokens consumed
                </p>
                <p className="mt-0.5 font-mono text-lg font-semibold text-foreground">0</p>
              </div>
              <div className="rounded-xl border border-border/50 bg-muted/20 p-3">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                  AI generations
                </p>
                <p className="mt-0.5 font-mono text-lg font-semibold text-foreground">0</p>
              </div>
            </div>
          </div>
        </div>

        {/* Details panel */}
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-xl sm:p-7">
            <div className="space-y-5">
              <div className="flex items-center gap-2 border-b border-border/50 pb-2.5">
                <User className="size-4 text-primary" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  User information
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-tight text-muted-foreground">
                    Full name
                  </p>
                  <div className="flex h-10 items-center rounded-xl border border-border/60 bg-muted/20 px-3 text-[13px] font-medium capitalize text-foreground">
                    {user?.name}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-tight text-muted-foreground">
                    Email address
                  </p>
                  <div className="flex h-10 min-w-0 items-center justify-between rounded-xl border border-border/60 bg-muted/20 px-3 text-[13px] font-medium text-foreground">
                    <span className="truncate pr-2">{user?.email}</span>
                    {user?.emailVerified && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[9px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <ShieldCheck className="size-3" /> Verified
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-5">
              <div className="flex items-center gap-2 border-b border-border/50 pb-2.5">
                <Database className="size-4 text-primary" />
                <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                  Account lifecycle
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-tight text-muted-foreground">
                    Account created
                  </p>
                  <div className="flex h-10 items-center gap-2 rounded-xl border border-border/60 bg-muted/20 px-3 font-mono text-[11px] text-muted-foreground">
                    <Clock className="size-3.5" />
                    {user?.createdAt ? new Date(user.createdAt).toLocaleString() : "N/A"}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <p className="text-[11px] font-semibold uppercase tracking-tight text-muted-foreground">
                    Last update
                  </p>
                  <div className="flex h-10 items-center gap-2 rounded-xl border border-border/60 bg-muted/20 px-3 font-mono text-[11px] text-muted-foreground">
                    <Clock className="size-3.5" />
                    {user?.updatedAt ? new Date(user.updatedAt).toLocaleString() : "N/A"}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-border/50 pt-4 text-[11px] text-muted-foreground">
              <Sparkles className="size-3.5 shrink-0 text-primary" />
              <span>
                To update your account email verification, please connect with
                platform support.
              </span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
