"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getAllTemplates } from "@/services/template.service";
import {
  Search,
  LayoutTemplate,
  ArrowRight,
  Star,
  TrendingUp,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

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

export default function TemplatesPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [search, setSearch] = useState<string>("");

  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  const { data, isLoading } = useQuery({
    queryKey: ["templates", "full-directory"],
    queryFn: async () => {
      const res = await getAllTemplates("isActive=true&limit=200");
      return res;
    },
  });

  const templates: ITemplate[] = data?.success ? data?.data : [];

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, search]);

  const structuralCategories = useMemo(() => {
    return ["All", ...Array.from(new Set(templates.map((t) => t.category)))];
  }, [templates]);

  const filteredTemplates = useMemo(() => {
    return templates.filter((t) => {
      const matchCategory = activeCategory === "All" || t.category === activeCategory;
      const matchSearch =
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [templates, activeCategory, search]);

  const totalItems = filteredTemplates.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;

  const paginatedTemplates = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredTemplates.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredTemplates, currentPage, itemsPerPage]);

  return (
    <main className="relative min-h-screen overflow-hidden pb-24 pt-32">
      <div className="page-glow" aria-hidden />
      <div className="pointer-events-none absolute -right-32 top-10 size-96 rounded-full bg-primary/[0.06] blur-[110px]" />
      <div className="pointer-events-none absolute -left-24 bottom-32 size-80 rounded-full bg-primary/[0.05] blur-[90px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <span className="eyebrow">
            <LayoutTemplate className="size-3.5" />
            Template library
          </span>
          <h1 className="mt-4 text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-5xl">
            500+ templates,{" "}
            <span className="font-serif italic text-primary">every format</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Expert-crafted starting points for every content need. Filter by
            category, search by keyword, and start generating in seconds.
          </p>

          <div className="relative mx-auto mt-7 max-w-md">
            <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search templates, formats, categories…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-11 rounded-full bg-card/60 pl-10 pr-10 text-[13px] shadow-sm backdrop-blur-xl"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="mb-8 flex flex-wrap justify-center gap-1.5">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-7 w-20 rounded-full" />
              ))
            : structuralCategories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wide transition-all ${
                    activeCategory === cat
                      ? "border-primary bg-primary text-primary-foreground shadow-sm"
                      : "border-border/70 bg-card/50 text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
        </div>

        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border/50 pb-3 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <span>
              {isLoading ? "Loading" : totalItems} template
              {!isLoading && totalItems === 1 ? "" : "s"} matching
            </span>
            {!isLoading && totalItems > 0 && (
              <span className="font-mono text-[11px] text-muted-foreground/60">
                ({Math.min(totalItems, (currentPage - 1) * itemsPerPage + 1)}-
                {Math.min(totalItems, currentPage * itemsPerPage)})
              </span>
            )}
          </div>
          <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground/70">
            <TrendingUp className="size-3.5 text-primary" />
            Sorted by popularity
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {isLoading ? (
            Array.from({ length: itemsPerPage }).map((_, i) => (
              <div
                key={i}
                className="flex h-[190px] flex-col justify-between rounded-2xl border border-border/60 bg-card/40 p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-3.5 w-16 rounded" />
                    <Skeleton className="h-3.5 w-12 rounded-full" />
                  </div>
                  <Skeleton className="h-4 w-5/6 rounded" />
                  <Skeleton className="h-3 w-full rounded" />
                  <Skeleton className="h-3 w-2/3 rounded" />
                </div>
                <div className="flex items-center justify-between border-t border-border/40 pt-3">
                  <Skeleton className="h-3.5 w-12 rounded" />
                  <Skeleton className="h-3.5 w-10 rounded" />
                </div>
              </div>
            ))
          ) : (
            paginatedTemplates.map((template, index) => (
              <Link
                key={template.id}
                href={`/dashboard/generate?templateId=${template.id}`}
                style={{ animationDelay: `${index * 40}ms` }}
                className="group animate-page-in relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-card/80 hover:shadow-[0_24px_60px_-40px_color-mix(in_oklch,var(--primary)_60%,transparent)]"
              >
                <div className="pointer-events-none absolute -right-10 -top-10 size-24 rounded-full bg-primary/[0.06] blur-2xl transition-colors group-hover:bg-primary/[0.12]" />
                <div className="relative z-10">
                  <div className="mb-2.5 flex items-center justify-between gap-2">
                    <span className="max-w-[120px] truncate rounded-full border border-border/50 bg-muted/50 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {template.category}
                    </span>
                    <Badge
                      variant="outline"
                      className="shrink-0 rounded-full border-primary/10 bg-primary/5 px-2 py-0 font-mono text-[8px] tracking-tight text-primary"
                    >
                      {template.type}
                    </Badge>
                  </div>
                  <h3 className="mb-1 line-clamp-1 text-sm font-semibold tracking-tight text-foreground transition-colors group-hover:text-primary">
                    {template.title}
                  </h3>
                  <p className="line-clamp-3 text-xs leading-relaxed text-muted-foreground">
                    {template.description}
                  </p>
                </div>

                <div className="relative z-10 mt-auto flex items-center justify-between border-t border-border/50 pt-3">
                  <div className="flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                    <Star className="size-3 fill-amber-500 text-amber-500" />
                    <span>{template._count?.generationJobs ?? 0} uses</span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-primary opacity-80 transition-all group-hover:translate-x-0.5 group-hover:opacity-100">
                    Use <ArrowRight className="size-3" />
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>

        {!isLoading && totalItems === 0 && (
          <div className="mx-auto mt-6 max-w-md rounded-2xl border border-dashed border-border/60 bg-card/40 py-16 text-center">
            <Sparkles className="mx-auto mb-3 size-8 text-muted-foreground/50" />
            <h3 className="mb-1 text-sm font-semibold text-foreground">No templates found</h3>
            <p className="mx-auto max-w-xs text-xs text-muted-foreground">
              Try a different search keyword, or pick another category.
            </p>
          </div>
        )}

        {!isLoading && totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2 border-t border-border/40 pt-6">
            <Button
              variant="outline"
              size="icon-sm"
              className="rounded-full disabled:opacity-40"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              <ChevronLeft className="size-4" />
            </Button>

            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, i) => {
                const pageNum = i + 1;
                if (
                  pageNum === 1 ||
                  pageNum === totalPages ||
                  Math.abs(pageNum - currentPage) <= 1
                ) {
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "default" : "outline"}
                      className={`size-8 rounded-full font-mono text-xs ${
                        currentPage === pageNum
                          ? ""
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </Button>
                  );
                }
                if (pageNum === 2 || pageNum === totalPages - 1) {
                  return (
                    <span
                      key={pageNum}
                      className="px-1 font-mono text-xs text-muted-foreground/60"
                    >
                      …
                    </span>
                  );
                }
                return null;
              })}
            </div>

            <Button
              variant="outline"
              size="icon-sm"
              className="rounded-full disabled:opacity-40"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              <ChevronRight className="size-4" />
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
