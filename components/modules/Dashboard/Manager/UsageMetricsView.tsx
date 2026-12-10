"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getUserPerformanceMetrics, getPerformanceMetrics } from "@/services/dashboard.service";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";
import { Users, BarChart3, TrendingUp, Star, LayoutGrid } from "lucide-react";

export default function UsageMetricsView() {
  const [period, setPeriod] = useState<string>("30d");

  const { data: userResponse, isLoading: isUserLoading } = useQuery({
    queryKey: ["manager", "user-performance", period],
    queryFn: () => getUserPerformanceMetrics(`period=${period}`).then((res) => res.data),
  });

  const { data: performanceResponse, isLoading: isPerfLoading } = useQuery({
    queryKey: ["manager", "engine-performance"],
    queryFn: () => getPerformanceMetrics().then((res) => res.data),
  });

  const summary = userResponse?.summary;
  const growthTimeline = userResponse?.growthTimeline || [];
  const modelDistribution = performanceResponse?.modelDistribution || [];
  const topTemplates = performanceResponse?.topTemplates || [];

  const statCards = [
    { title: "Total registered users", val: summary?.totalUsers, sub: "Total base account signatures", icon: Users },
    { title: "Period registrations", val: summary?.newUsersCount, sub: `Net growth within trailing ${period}`, icon: TrendingUp },
    {
      title: "Velocity growth index",
      val: summary?.growthPercentage ? `${summary.growthPercentage}%` : undefined,
      sub: "Comparative structural scale velocity",
      icon: BarChart3,
    },
  ];

  const tooltipStyle = {
    backgroundColor: "var(--popover)",
    borderRadius: "0.75rem",
    border: "1px solid color-mix(in oklch, var(--border) 70%, transparent)",
    boxShadow: "0 20px 40px -30px color-mix(in oklch, var(--foreground) 40%, transparent)",
  };

  return (
    <div className="animate-page-in space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 backdrop-blur-xl sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <span className="eyebrow">
              <BarChart3 className="size-3" />
              Platform analytics
            </span>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
              Distribution <span className="font-serif italic text-primary">metrics</span>
            </h1>
            <p className="max-w-xl text-[13px] leading-relaxed text-muted-foreground">
              Monitor infrastructure footprint curves and blueprint run
              dependencies across computational nodes.
            </p>
          </div>
          <div className="flex w-fit shrink-0 rounded-lg border border-border/50 bg-muted/40 p-0.5 self-start sm:self-auto">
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
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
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
              {isUserLoading ? (
                <div className="space-y-2">
                  <Skeleton className="h-7 w-16" />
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
          <CardHeader>
            <CardTitle className="text-sm font-semibold tracking-tight">
              Identity registration trajectory
            </CardTitle>
            <CardDescription className="text-xs">
              Account signups mapped chronologically.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[260px] w-full pt-2">
            {isUserLoading ? (
              <Skeleton className="h-full w-full rounded-xl" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={growthTimeline} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="userGrowth" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--chart-1)" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="color-mix(in oklch, var(--border) 70%, transparent)"
                  />
                  <XAxis
                    dataKey="date"
                    style={{ fontSize: "10px", fontFamily: "var(--font-mono)", fill: "var(--muted-foreground)" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    style={{ fontSize: "10px", fontFamily: "var(--font-mono)", fill: "var(--muted-foreground)" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    labelStyle={{ fontSize: "11px", fontWeight: 600, fontFamily: "var(--font-mono)", color: "var(--foreground)" }}
                    itemStyle={{ fontSize: "11px", fontFamily: "var(--font-mono)" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="registrations"
                    name="Signups"
                    stroke="var(--chart-1)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#userGrowth)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader>
            <CardTitle className="text-sm font-semibold tracking-tight">
              Infrastructure model loads
            </CardTitle>
            <CardDescription className="text-xs">
              Aggregated run distribution metrics.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[260px] w-full">
            {isPerfLoading ? (
              <Skeleton className="h-full w-full rounded-xl" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={modelDistribution} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="color-mix(in oklch, var(--border) 70%, transparent)"
                  />
                  <XAxis
                    dataKey="model"
                    style={{ fontSize: "9px", fontFamily: "var(--font-mono)", fill: "var(--muted-foreground)" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    style={{ fontSize: "10px", fontFamily: "var(--font-mono)", fill: "var(--muted-foreground)" }}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={tooltipStyle}
                    itemStyle={{ fontSize: "11px", fontFamily: "var(--font-mono)" }}
                  />
                  <Bar
                    dataKey="usageCount"
                    name="Calls count"
                    fill="var(--chart-2)"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={30}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top templates */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <LayoutGrid className="size-4 text-primary" />
            Top performing blueprints
          </CardTitle>
          <CardDescription className="text-xs">
            Most requested template presets ordered by total compilation volume.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {isPerfLoading ? (
              Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-muted/20 p-3.5">
                  <div className="flex-1 space-y-1.5">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                  <Skeleton className="h-6 w-10 rounded-full" />
                </div>
              ))
            ) : topTemplates.length > 0 ? (
              topTemplates.map((template, index) => (
                <div
                  key={template.id}
                  className="flex items-center justify-between gap-3 rounded-xl border border-border/50 bg-muted/20 p-3.5 text-xs transition-colors hover:border-primary/25 hover:bg-muted/40"
                >
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] font-bold text-primary">
                        #{String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="truncate font-semibold text-foreground">{template.title}</p>
                    </div>
                    <p className="truncate font-mono text-[10px] text-muted-foreground">
                      ID: {template.id.slice(0, 8)}…
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 font-mono text-[11px] font-bold text-primary">
                    <Star className="size-3 fill-current" />
                    {template.count}
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-10 text-center font-mono text-xs text-muted-foreground">
                No blueprint usage histories analyzed yet.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
