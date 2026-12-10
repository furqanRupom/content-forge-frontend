"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getContentLogsMetrics,
  getUserPerformanceMetrics,
  getPerformanceMetrics,
} from "@/services/dashboard.service";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import {
  ShieldCheck,
  Users,
  Activity,
  Percent,
  ArrowUpRight,
  ShieldAlert,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";

interface ManagerDashboardViewProps {
  initialUser: any;
}

const velocityChartConfig = {
  registrations: {
    label: "Signups",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

const distributionChartConfig = {
  usageCount: {
    label: "Calls Count",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

const statusStyles: Record<string, string> = {
  COMPLETED: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  FAILED: "border-destructive/20 bg-destructive/10 text-destructive",
};

export default function ManagerDashboardView({ initialUser }: ManagerDashboardViewProps) {
  const [period, setPeriod] = useState<string>("30d");

  const greeting = React.useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  }, []);

  const { data: contentLogs, isLoading: isLogsLoading } = useQuery({
    queryKey: ["manager", "content-logs"],
    queryFn: () => getContentLogsMetrics().then((res) => res.data),
  });

  const { data: userMetrics, isLoading: isUserLoading } = useQuery({
    queryKey: ["manager", "user-metrics", period],
    queryFn: () => getUserPerformanceMetrics(`period=${period}`).then((res) => res.data),
  });

  const { data: engineMetrics, isLoading: isEngineLoading } = useQuery({
    queryKey: ["manager", "performance-metrics"],
    queryFn: () => getPerformanceMetrics().then((res) => res.data),
  });

  const statCards = [
    {
      title: "Total user accounts",
      val: userMetrics?.summary?.totalUsers,
      sub: "Total base footprint",
      icon: Users,
    },
    {
      title: "Registration velocity",
      val: userMetrics?.summary?.newUsersCount,
      sub: `New signups (${period})`,
      icon: ArrowUpRight,
    },
    {
      title: "Pipeline stability",
      val: contentLogs?.summary?.stabilityRate ? `${contentLogs.summary.stabilityRate}%` : undefined,
      sub: "Global compilation metrics",
      icon: Percent,
    },
    {
      title: "Active logs queued",
      val: contentLogs?.summary?.processingRuns,
      sub: "Processes currently executing",
      icon: Activity,
    },
  ];

  return (
    <div className="animate-page-in space-y-6">
      {/* Executive spotlight */}
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 shadow-[0_20px_50px_-40px_color-mix(in_oklch,var(--foreground)_45%,transparent)] backdrop-blur-xl sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-primary/12 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <span className="eyebrow">
              <ShieldCheck className="size-3" />
              Management control
            </span>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
              {greeting},{" "}
              <span className="font-serif italic text-primary capitalize">
                {initialUser?.name || "Manager"}
              </span>
            </h1>
            <p className="max-w-xl text-[13px] leading-relaxed text-muted-foreground">
              Overseeing platform velocity metrics, infrastructure load rates,
              registration curves, and engine run logs.
            </p>
          </div>
          <div className="shrink-0 self-start rounded-xl border border-border/50 bg-muted/40 px-3.5 py-2 font-mono text-[11px] text-muted-foreground sm:self-auto">
            Operator ID:{" "}
            <span className="font-semibold text-foreground">
              {initialUser?.id?.slice(0, 8) || "N/A"}
            </span>
          </div>
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => (
          <Card
            key={card.title}
            className="group relative overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/25"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {card.title}
              </CardTitle>
              <span className="flex size-8 items-center justify-center rounded-lg border border-primary/10 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                <card.icon className="size-3.5" />
              </span>
            </CardHeader>
            <CardContent>
              {isLogsLoading || isUserLoading ? (
                <div className="space-y-2">
                  <Skeleton className="h-7 w-20" />
                  <Skeleton className="h-3 w-32" />
                </div>
              ) : (
                <>
                  <div className="font-mono text-2xl font-semibold tracking-tight text-foreground">
                    {card.val ?? 0}
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground">{card.sub}</p>
                </>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="flex flex-col justify-between lg:col-span-2">
          <CardHeader className="flex flex-col items-stretch justify-between gap-4 pb-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <CardTitle className="text-sm font-semibold tracking-tight">
                Identity registration velocity
              </CardTitle>
              <CardDescription className="text-xs">
                Timeline vectors plotting account creation curves.
              </CardDescription>
            </div>
            <div className="flex w-fit rounded-lg border border-border/50 bg-muted/40 p-0.5">
              {["7d", "30d", "90d"].map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`cursor-pointer rounded-md px-3 py-1 text-[10px] font-semibold uppercase tracking-wider transition-all ${
                    period === p
                      ? "bg-card text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-center px-2 pt-2 sm:px-4 sm:pb-4">
            {isUserLoading ? (
              <Skeleton className="h-[260px] w-full rounded-xl" />
            ) : (
              <ChartContainer config={velocityChartConfig} className="aspect-auto h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={userMetrics?.growthTimeline || []}
                    margin={{ left: 8, right: 12, top: 10, bottom: 5 }}
                  >
                    <defs>
                      <linearGradient id="colorRegistrations" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="var(--color-registrations)" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="var(--color-registrations)" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      vertical={false}
                      stroke="color-mix(in oklch, var(--border) 70%, transparent)"
                      strokeDasharray="3 3"
                    />
                    <XAxis
                      dataKey="date"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      minTickGap={32}
                      style={{
                        fontSize: "10px",
                        fontFamily: "var(--font-mono)",
                        fill: "var(--muted-foreground)",
                      }}
                      tickFormatter={(value) => {
                        const date = new Date(value);
                        return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
                      }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      style={{
                        fontSize: "10px",
                        fontFamily: "var(--font-mono)",
                        fill: "var(--muted-foreground)",
                      }}
                    />
                    <ChartTooltip
                      content={
                        <ChartTooltipContent
                          className="w-[160px] rounded-xl border-border font-mono text-xs shadow-xl"
                          nameKey="registrations"
                          labelFormatter={(value) => {
                            return new Date(value).toLocaleDateString("en-US", {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            });
                          }}
                        />
                      }
                    />
                    <Area
                      type="monotone"
                      dataKey="registrations"
                      stroke="var(--color-registrations)"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorRegistrations)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="text-sm font-semibold tracking-tight">
              Model call allocations
            </CardTitle>
            <CardDescription className="text-xs">
              Usage density across discrete processing engines.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-1 flex-col justify-center px-2 pt-2 sm:px-4 sm:pb-4">
            {isEngineLoading ? (
              <Skeleton className="h-[260px] w-full rounded-xl" />
            ) : (
              <ChartContainer config={distributionChartConfig} className="aspect-auto h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={engineMetrics?.modelDistribution || []}
                    margin={{ left: 8, right: 12, top: 10, bottom: 5 }}
                  >
                    <CartesianGrid
                      vertical={false}
                      stroke="color-mix(in oklch, var(--border) 70%, transparent)"
                      strokeDasharray="3 3"
                    />
                    <XAxis
                      dataKey="model"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      style={{
                        fontSize: "9px",
                        fontFamily: "var(--font-mono)",
                        fill: "var(--muted-foreground)",
                      }}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      style={{
                        fontSize: "10px",
                        fontFamily: "var(--font-mono)",
                        fill: "var(--muted-foreground)",
                      }}
                    />
                    <ChartTooltip
                      content={
                        <ChartTooltipContent
                          className="w-[160px] rounded-xl border-border font-mono text-xs shadow-xl"
                          nameKey="usageCount"
                        />
                      }
                    />
                    <Bar
                      dataKey="usageCount"
                      fill="var(--color-usageCount)"
                      radius={[6, 6, 0, 0]}
                      maxBarSize={32}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </ChartContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Live pipeline logs */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <div className="space-y-0.5">
            <CardTitle className="text-sm font-semibold tracking-tight">
              Live pipeline content logs
            </CardTitle>
            <CardDescription className="text-xs">
              System-wide transactional workspace generation events.
            </CardDescription>
          </div>
          <Badge variant="outline" className="rounded-full bg-muted/60 px-2.5 font-mono text-[9px] font-semibold tracking-wide">
            Realtime tracking
          </Badge>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="w-full min-w-[640px] text-xs">
            <div className="grid grid-cols-12 gap-4 border-b border-border/60 px-2 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              <div className="col-span-3">User node</div>
              <div className="col-span-2">Engine model</div>
              <div className="col-span-4">Input snippet context</div>
              <div className="col-span-2">Timestamp</div>
              <div className="col-span-1 text-right">Status</div>
            </div>

            {isLogsLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="grid grid-cols-12 items-center gap-4 border-b border-border/30 px-2 py-3">
                  <div className="col-span-3"><Skeleton className="h-3.5 w-3/4" /></div>
                  <div className="col-span-2"><Skeleton className="h-3.5 w-1/2" /></div>
                  <div className="col-span-4"><Skeleton className="h-3.5 w-5/6" /></div>
                  <div className="col-span-2"><Skeleton className="h-3.5 w-2/3" /></div>
                  <div className="col-span-1 text-right"><Skeleton className="ml-auto h-4 w-12 rounded-full" /></div>
                </div>
              ))
            ) : contentLogs?.recentLogs && contentLogs.recentLogs.length > 0 ? (
              contentLogs.recentLogs.map((log) => (
                <div
                  key={log.id}
                  className="grid grid-cols-12 items-center gap-4 border-b border-border/30 px-2 py-2.5 transition-colors last:border-none hover:bg-muted/30"
                >
                  <div className="col-span-3 min-w-0">
                    <p className="truncate font-medium text-foreground">
                      {log.user?.name || "Unknown operator"}
                    </p>
                    <p className="truncate font-mono text-[10px] text-muted-foreground">
                      {log.user?.email || "N/A"}
                    </p>
                  </div>
                  <div className="col-span-2 truncate font-mono text-[11px] text-muted-foreground">
                    {log.model}
                  </div>
                  <div className="col-span-4 truncate italic text-muted-foreground">
                    &ldquo;{log.generatedContent?.title || log.inputPrompt || "Empty context body"}&rdquo;
                  </div>
                  <div className="col-span-2 font-mono text-[10px] text-muted-foreground">
                    {new Date(log.createdAt).toLocaleString(undefined, {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </div>
                  <div className="col-span-1 text-right">
                    <Badge
                      variant="outline"
                      className={`rounded-full px-2 py-0 font-mono text-[9px] font-semibold tracking-wide ${
                        statusStyles[log.status] ||
                        "border-blue-500/20 bg-blue-500/10 text-blue-500"
                      }`}
                    >
                      {log.status}
                    </Badge>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <ShieldAlert className="mb-2 size-7 opacity-25" />
                <p className="font-mono text-xs">No workspace engine run logs available.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
