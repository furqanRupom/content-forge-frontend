"use client";

import React, { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  getDashboardOverview,
  getDashboardChartData,
  getDashboardActivity,
} from "@/services/dashboard.service";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { Sparkles, Zap, Coins, Star, ArrowUpRight, History, FileText, ArrowRight } from "lucide-react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis, ResponsiveContainer } from "recharts";
import Link from "next/link";

interface UserDashboardViewProps {
  initialUser: any;
}

const chartConfig = {
  total: {
    label: "Total Runs",
    color: "var(--chart-1)",
  },
  completed: {
    label: "Completed",
    color: "var(--chart-2)",
  },
  failed: {
    label: "Failed Keys",
    color: "var(--destructive)",
  },
} satisfies ChartConfig;

const statusStyles: Record<string, string> = {
  COMPLETED: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  FAILED: "border-destructive/20 bg-destructive/10 text-destructive",
  PROCESSING: "border-blue-500/20 bg-blue-500/10 text-blue-500",
  QUEUED: "border-blue-500/20 bg-blue-500/10 text-blue-500",
};

export default function UserDashboardView({ initialUser }: UserDashboardViewProps) {
  const [period, setPeriod] = useState<string>("7d");
  const [activeChart, setActiveChart] = useState<keyof typeof chartConfig>("total");

  const { data: overviewData, isLoading: isOverviewLoading } = useQuery({
    queryKey: ["dashboard", "overview"],
    queryFn: () => getDashboardOverview().then((res) => res.data),
  });

  const { data: chartResponse, isLoading: isChartLoading } = useQuery({
    queryKey: ["dashboard", "charts", period],
    queryFn: () => getDashboardChartData(`period=${period}`).then((res) => res.data),
  });

  const { data: activityData, isLoading: isActivityLoading } = useQuery({
    queryKey: ["dashboard", "activity"],
    queryFn: () => getDashboardActivity("page=1&limit=5").then((res) => res.data),
  });

  const timelineData = chartResponse?.data || [];

  const totalMetrics = useMemo(() => {
    return {
      total: timelineData.reduce((acc: number, curr: any) => acc + (curr.total || 0), 0),
      completed: timelineData.reduce((acc: number, curr: any) => acc + (curr.completed || 0), 0),
      failed: timelineData.reduce((acc: number, curr: any) => acc + (curr.failed || 0), 0),
    };
  }, [timelineData]);

  const stats = [
    {
      title: "Total generations",
      val: overviewData?.totalGenerations,
      sub: "All runs initiated",
      icon: FileText,
    },
    {
      title: "Tokens used",
      val: overviewData?.totalTokensUsed?.toLocaleString(),
      sub: "Processing overhead",
      icon: Coins,
    },
    {
      title: "Success rate",
      val: overviewData?.successRate ? `${overviewData.successRate}%` : undefined,
      sub: "Pipeline completion",
      icon: Zap,
    },
    {
      title: "Bookmarked",
      val: overviewData?.totalFavorites,
      sub: "Saved favourite entries",
      icon: Star,
    },
  ];

  return (
    <div className="animate-page-in space-y-6">
      {/* Welcome card */}
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 shadow-[0_20px_50px_-40px_color-mix(in_oklch,var(--foreground)_45%,transparent)] backdrop-blur-xl sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-primary/12 blur-3xl" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
        <div className="relative z-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <span className="eyebrow">
              <Sparkles className="size-3" />
              Workspace hub
            </span>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
              Welcome back,{" "}
              <span className="font-serif italic text-primary">
                {initialUser?.name?.split(" ")[0] || "there"}
              </span>
            </h1>
            <p className="max-w-xl text-[13px] leading-relaxed text-muted-foreground">
              Review your generation footprint, jump into recent outputs, or open
              the studio and start something new.
            </p>
          </div>
          <Link href="/dashboard/generate" className="shrink-0">
            <Button size="lg" className="group h-10 gap-2 px-5 text-[13px]">
              Open studio
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((card) => (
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
              {isOverviewLoading ? (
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

      {/* Chart + Activity */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <Card className="flex flex-col justify-between xl:col-span-2">
          <CardHeader className="flex flex-col items-stretch justify-between gap-4 pb-4 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <CardTitle className="text-sm font-semibold tracking-tight">
                Generation metrics
              </CardTitle>
              <CardDescription className="text-xs">
                Select a series to isolate throughput over time.
              </CardDescription>

              <div className="mt-2 flex w-fit rounded-lg border border-border/50 bg-muted/40 p-0.5">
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
            </div>

            <div className="flex overflow-hidden rounded-xl border border-border/60">
              {(["total", "completed", "failed"] as const).map((key) => (
                <button
                  key={key}
                  onClick={() => setActiveChart(key)}
                  className={`flex min-w-[86px] flex-1 flex-col gap-1 border-r border-border/40 px-4 py-2.5 text-left transition-colors last:border-r-0 hover:bg-muted/40 ${
                    activeChart === key ? "bg-muted/60" : ""
                  }`}
                >
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {chartConfig[key].label}
                  </span>
                  <span className="text-lg font-semibold leading-none text-foreground">
                    {isChartLoading ? (
                      <Skeleton className="mt-1 h-4 w-10" />
                    ) : (
                      totalMetrics[key].toLocaleString()
                    )}
                  </span>
                </button>
              ))}
            </div>
          </CardHeader>

          <CardContent className="flex flex-1 flex-col justify-center px-2 pt-2 sm:px-4 sm:pb-4">
            {isChartLoading ? (
              <Skeleton className="h-[260px] w-full rounded-xl" />
            ) : (
              <ChartContainer config={chartConfig} className="aspect-auto h-[260px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={timelineData} margin={{ left: 8, right: 12, top: 10, bottom: 5 }}>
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
                          nameKey={activeChart}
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
                    <Line
                      dataKey={activeChart}
                      type="monotone"
                      stroke={chartConfig[activeChart].color}
                      strokeWidth={2}
                      dot={false}
                      activeDot={{ r: 4, strokeWidth: 0, fill: chartConfig[activeChart].color }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <div className="space-y-0.5">
              <CardTitle className="text-sm font-semibold tracking-tight">Recent runs</CardTitle>
              <CardDescription className="text-xs">Latest execution statuses.</CardDescription>
            </div>
            <Link
              href="/dashboard/history"
              className="flex items-center gap-0.5 text-[11px] font-semibold text-primary hover:underline"
            >
              History <ArrowUpRight className="size-3" />
            </Link>
          </CardHeader>
          <CardContent className="max-h-[340px] flex-1 space-y-1 overflow-y-auto pr-1">
            {isActivityLoading ? (
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between gap-4 p-2">
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-3.5 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                  <Skeleton className="h-4 w-14 rounded-full" />
                </div>
              ))
            ) : activityData?.recentGenerations && activityData.recentGenerations.length > 0 ? (
              activityData.recentGenerations.map((job) => (
                <Link
                  key={job.id}
                  href={`/dashboard/generate/${job.id}`}
                  className="group flex items-center justify-between gap-3 rounded-xl px-2 py-2.5 transition-colors hover:bg-muted/40"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="truncate text-xs font-medium text-foreground transition-colors group-hover:text-primary">
                      {job.generatedContent?.title || job.inputPrompt || "Untitled generation"}
                    </p>
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground">
                      <span>{job.model}</span>
                      <span>·</span>
                      <span>{job.tokensUsed?.toLocaleString()} tkn</span>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={`shrink-0 rounded-full px-2 py-0 font-mono text-[9px] font-semibold tracking-wide ${
                      statusStyles[job.status] ||
                      "border-border/60 bg-muted/50 text-muted-foreground"
                    }`}
                  >
                    {job.status}
                  </Badge>
                </Link>
              ))
            ) : (
              <div className="flex h-full flex-col items-center justify-center py-12 text-center text-muted-foreground">
                <History className="mb-2 size-6 opacity-30" />
                <p className="font-mono text-xs">No recent runs tracked yet.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
