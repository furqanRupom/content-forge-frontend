"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getContentLogsMetrics } from "@/services/dashboard.service";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ShieldAlert,
  Search,
  RefreshCw,
  Layers,
  CheckCircle2,
  XCircle,
  ScrollText,
} from "lucide-react";
import { IContentLogsMetrics } from "@/types/dashboard.types";

const statusStyles: Record<string, string> = {
  COMPLETED: "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  FAILED: "border-destructive/20 bg-destructive/10 text-destructive",
};

export default function ContentLogsView() {
  const [searchTerm, setSearchTerm] = useState("");

  const { data: response, isLoading, refetch, isFetching } = useQuery({
    queryKey: ["manager", "detailed-content-logs"],
    queryFn: () => getContentLogsMetrics().then((res) => res.data),
  });

  const logsData: IContentLogsMetrics["summary"] | undefined = response?.summary;
  const logsList = response?.recentLogs || [];

  const filteredLogs = logsList.filter((log) => {
    const term = searchTerm.toLowerCase();
    return (
      log.inputPrompt.toLowerCase().includes(term) ||
      log.model.toLowerCase().includes(term) ||
      log.user?.name.toLowerCase().includes(term) ||
      log.user?.email.toLowerCase().includes(term)
    );
  });

  const statCards = [
    { title: "Total tracked runs", val: logsData?.totalRuns, sub: "Historical operations index", icon: Layers },
    { title: "Current executions", val: logsData?.processingRuns, sub: "Active parsing buffers", icon: RefreshCw },
    { title: "Failed lifecycles", val: logsData?.failedRuns, sub: "Terminated compilation traces", icon: XCircle },
    {
      title: "Stability yield",
      val: logsData?.stabilityRate ? `${logsData.stabilityRate}%` : undefined,
      sub: "Operational uptime efficiency",
      icon: CheckCircle2,
    },
  ];

  return (
    <div className="animate-page-in space-y-6">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-6 backdrop-blur-xl sm:p-7">
        <div className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <span className="eyebrow">
              <ScrollText className="size-3" />
              Audit trail
            </span>
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
              Pipeline <span className="font-serif italic text-primary">generation logs</span>
            </h1>
            <p className="max-w-xl text-[13px] leading-relaxed text-muted-foreground">
              Audit transactional histories, trace model input parameters, and
              analyse generation health states.
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            disabled={isFetching}
            className="shrink-0 self-start gap-1.5 sm:self-auto"
          >
            <RefreshCw className={`size-3.5 ${isFetching ? "animate-spin" : ""}`} />
            Sync buffer
          </Button>
        </div>
      </div>

      {/* Stability metrics */}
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
              {isLoading ? (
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

      {/* Filter + table shell */}
      <Card>
        <CardHeader className="pb-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Filter logs by user email, model name, prompt text…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="h-9 rounded-full bg-muted/30 pl-9 text-xs"
            />
          </div>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="w-full min-w-[800px] text-xs">
            <div className="grid grid-cols-12 gap-4 border-b border-border/60 px-2 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              <div className="col-span-3">User node</div>
              <div className="col-span-2">Engine target</div>
              <div className="col-span-4">Input snippet context</div>
              <div className="col-span-2">Timestamp</div>
              <div className="col-span-1 text-right">Status</div>
            </div>

            {isLoading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="grid grid-cols-12 items-center gap-4 border-b border-border/30 px-2 py-3">
                  <div className="col-span-3"><Skeleton className="h-3.5 w-3/4" /></div>
                  <div className="col-span-2"><Skeleton className="h-3.5 w-1/2" /></div>
                  <div className="col-span-4"><Skeleton className="h-3.5 w-5/6" /></div>
                  <div className="col-span-2"><Skeleton className="h-3.5 w-2/3" /></div>
                  <div className="col-span-1"><Skeleton className="ml-auto h-4 w-12 rounded-full" /></div>
                </div>
              ))
            ) : filteredLogs.length > 0 ? (
              filteredLogs.map((log) => (
                <div
                  key={log.id}
                  className="grid grid-cols-12 items-center gap-4 border-b border-border/30 px-2 py-3 transition-colors last:border-none hover:bg-muted/30"
                >
                  <div className="col-span-3 min-w-0">
                    <p className="truncate font-semibold text-foreground">
                      {log.user?.name || "Anonymous operator"}
                    </p>
                    <p className="truncate font-mono text-[10px] text-muted-foreground">
                      {log.user?.email || "N/A"}
                    </p>
                  </div>
                  <div className="col-span-2 truncate font-mono text-[11px] text-muted-foreground">
                    {log.model}
                  </div>
                  <div className="col-span-4 min-w-0">
                    <p className="truncate font-medium text-foreground">
                      &ldquo;{log.generatedContent?.title || "Untitled context execution"}&rdquo;
                    </p>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-muted-foreground/80">
                      {log.inputPrompt}
                    </p>
                  </div>
                  <div className="col-span-2 font-mono text-[10px] text-muted-foreground">
                    {new Date(log.createdAt).toLocaleString(undefined, {
                      dateStyle: "short",
                      timeStyle: "medium",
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
              <div className="flex flex-col items-center justify-center py-16 text-center text-muted-foreground">
                <ShieldAlert className="mb-2 size-7 opacity-25" />
                <p className="font-mono text-xs">
                  No pipeline generation matching filter criteria.
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
