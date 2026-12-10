"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, LayoutTemplate, Layers } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { getAllTemplates } from "@/services/template.service";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import Reveal from "@/components/animations/Reveal";

export interface ITemplate {
  id: string;
  key: string;
  title: string;
  description: string;
  type: string;
  category: string;
  promptHint: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  generationJobs: [];
  _count: {
    generationJobs: number;
  };
}

export default function TemplatesSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const { data, isLoading } = useQuery({
    queryKey: ["templates", "active-library"],
    queryFn: async () => {
      const res = await getAllTemplates("isActive=true&limit=100");
      return res;
    },
  });

  const templates: ITemplate[] = data?.success ? data?.data : [];

  const categoryMap = templates.reduce(
    (acc, current) => {
      acc[current.category] = (acc[current.category] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  const dynamicCategories = Object.entries(categoryMap).map(([name, count]) => ({
    name,
    count,
  }));

  const filteredTemplates =
    selectedCategory === "All"
      ? templates.slice(0, 6)
      : templates.filter((t) => t.category === selectedCategory).slice(0, 6);

  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute -left-32 bottom-0 size-80 rounded-full bg-primary/[0.06] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <span className="eyebrow">
              <LayoutTemplate className="size-3.5" />
              Template library
            </span>
            <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Start from a{" "}
              <span className="font-serif italic text-primary">proven template</span>
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted-foreground">
              Browse templates crafted by expert copywriters. Filter by format,
              industry or goal — then let AI do the heavy lifting.
            </p>
          </div>
          <Link
            href="/templates"
            className="group inline-flex shrink-0 items-center gap-1.5 text-[13px] font-semibold text-primary"
          >
            View all templates
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>

        <div className="mb-8 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory("All")}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-medium transition-all ${
              selectedCategory === "All"
                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                : "border-border/70 bg-card/50 text-muted-foreground hover:border-primary/30 hover:text-foreground"
            }`}
          >
            All templates
          </button>
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-7 w-24 rounded-full" />
              ))
            : dynamicCategories.map(({ name, count }) => (
                <button
                  key={name}
                  onClick={() => setSelectedCategory(name)}
                  className={`cursor-pointer rounded-full border px-3 py-1.5 text-[11px] font-medium transition-all ${
                    selectedCategory === name
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border/70 bg-card/50 text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  }`}
                >
                  {name}
                  <span
                    className={`ml-1.5 ${
                      selectedCategory === name
                        ? "text-primary-foreground/70"
                        : "text-muted-foreground/60"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {isLoading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="flex h-[180px] flex-col justify-between rounded-2xl border border-border/60 bg-card/40 p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-3 w-16 rounded" />
                    <Skeleton className="h-4 w-12 rounded-full" />
                  </div>
                  <Skeleton className="h-4 w-3/4 rounded" />
                  <Skeleton className="h-3 w-full rounded" />
                  <Skeleton className="h-3 w-5/6 rounded" />
                </div>
                <div className="flex items-center justify-between border-t border-border/40 pt-3">
                  <Skeleton className="h-3 w-14 rounded" />
                  <Skeleton className="h-3 w-20 rounded" />
                </div>
              </div>
            ))
          ) : filteredTemplates.length > 0 ? (
            filteredTemplates.map((template, index) => (
              <Link
                key={template.id}
                href={`/dashboard/generate?templateId=${template.id}`}
                style={{ animationDelay: `${index * 55}ms` }}
                className="group animate-page-in relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card/80 hover:shadow-[0_26px_60px_-38px_color-mix(in_oklch,var(--primary)_60%,transparent)]"
              >
                <div className="pointer-events-none absolute -right-12 -top-12 size-28 rounded-full bg-primary/[0.06] blur-2xl transition-colors group-hover:bg-primary/[0.12]" />

                <div className="relative z-10">
                  <div className="mb-3.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      <Layers className="size-3 text-primary/70" />
                      {template.category}
                    </span>
                    <Badge
                      variant="outline"
                      className="rounded-full border-border/60 bg-muted/40 px-2 py-0 font-mono text-[9px] tracking-tight"
                    >
                      {template.type}
                    </Badge>
                  </div>
                  <h3 className="text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {template.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {template.description}
                  </p>
                </div>

                <div className="relative z-10 mt-5 flex items-center justify-between border-t border-border/50 pt-3.5">
                  <span className="font-mono text-[11px] text-muted-foreground/80">
                    {template._count?.generationJobs ?? 0} uses
                  </span>
                  <span className="flex items-center gap-1 text-[11px] font-semibold text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:translate-x-1">
                    Use template <ArrowRight className="size-3" />
                  </span>
                </div>
              </Link>
            ))
          ) : (
            <div className="col-span-1 rounded-2xl border border-dashed border-border/70 bg-muted/10 py-12 text-center sm:col-span-2 lg:col-span-3">
              <p className="font-mono text-xs text-muted-foreground">
                No active templates catalogued under this category.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
