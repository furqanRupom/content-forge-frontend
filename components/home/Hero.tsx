"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Sparkles, Play, CheckCircle2, Wand2, Gauge, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const trustBadges = [
  "No credit card required",
  "500+ templates",
  "Free while in beta",
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function HeroSection() {
  return (
    <section className="relative flex flex-col items-center overflow-hidden pb-24 pt-36 sm:pt-40">
      <div className="aurora opacity-70" aria-hidden />
      <div className="absolute inset-0 grid-bg opacity-50 [mask-image:radial-gradient(ellipse_75%_55%_at_50%_0%,black_55%,transparent_100%)]" />
      <div className="noise-overlay" aria-hidden />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="eyebrow">
            <Sparkles className="size-3.5" />
            AI content studio · Now in beta
            <Badge className="ml-1 h-4 rounded-full border-0 bg-primary/15 px-1.5 text-[9px] font-bold text-primary">
              NEW
            </Badge>
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease }}
          className="mx-auto mt-7 max-w-4xl text-balance text-[2.75rem] font-semibold leading-[1.03] tracking-[-0.035em] sm:text-6xl md:text-7xl"
        >
          Forge content that
          <br className="hidden sm:block" />{" "}
          <span className="relative inline-block">
            <span className="text-gradient font-serif italic tracking-[-0.01em]">
              actually converts
            </span>
            <motion.svg
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.9, ease: "easeInOut" }}
              className="absolute -bottom-2 left-0 right-0 w-full"
              viewBox="0 0 400 12"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M2 8 Q100 2 200 8 Q300 14 398 6"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="text-primary/45"
              />
            </motion.svg>
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.18, ease }}
          className="mx-auto mt-6 max-w-2xl text-pretty text-[15px] leading-relaxed text-muted-foreground sm:text-base"
        >
          From blank page to polished copy in seconds. ContentForge pairs 500+
          expert-crafted templates with a fast AI writing studio, so blogs,
          emails, ads and social posts stop being a bottleneck.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.26, ease }}
          className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Link href="/register" className="w-full sm:w-auto">
            <Button size="lg" className="group h-11 w-full px-6 text-sm font-semibold sm:w-auto">
              Start forging free
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
          </Link>

          <Button
            variant="outline"
            size="lg"
            className="h-11 w-full gap-2.5 px-5 text-sm sm:w-auto"
          >
            <span className="flex size-6 items-center justify-center rounded-full bg-primary/10">
              <Play className="ml-0.5 size-2.5 fill-primary text-primary" />
            </span>
            Watch the 90s demo
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {trustBadges.map((badge) => (
            <div
              key={badge}
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
            >
              <CheckCircle2 className="size-3.5 shrink-0 text-primary" />
              {badge}
            </div>
          ))}
        </motion.div>

        {/* Studio preview */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.45, ease }}
          className="relative mx-auto mt-16 max-w-4xl"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-primary/10 blur-3xl" aria-hidden />

          <div className="glass-strong relative overflow-hidden rounded-2xl">
            <div className="flex items-center gap-2 border-b border-border/60 bg-muted/20 px-4 py-3">
              <div className="flex gap-1.5">
                <span className="size-2.5 rounded-full bg-foreground/15" />
                <span className="size-2.5 rounded-full bg-foreground/15" />
                <span className="size-2.5 rounded-full bg-foreground/15" />
              </div>
              <div className="mx-auto flex items-center gap-2 rounded-full border border-border/50 bg-background/50 px-3 py-1 text-[10px] text-muted-foreground">
                <span className="size-1.5 rounded-full bg-emerald-500" />
                app.contentforge.ai/generate
              </div>
            </div>

            <div className="grid min-h-[240px] gap-5 p-5 text-left sm:grid-cols-2 sm:p-7">
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    Prompt
                  </div>
                  <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[9px] font-semibold text-primary">
                    <Wand2 className="size-2.5" /> Gemini
                  </span>
                </div>
                <div className="rounded-xl border border-border/60 bg-background/60 p-3.5 text-xs leading-relaxed text-foreground/85 shadow-inner">
                  Write a launch email for a project-management SaaS aimed at
                  startup founders. Confident, warm, a little bold…
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <div className="rounded-full border border-primary/20 bg-primary/10 px-2.5 py-1 text-[10px] font-semibold text-primary">
                    Email
                  </div>
                  <div className="rounded-full border border-border/50 bg-muted/60 px-2.5 py-1 text-[10px] text-muted-foreground">
                    Professional
                  </div>
                  <div className="rounded-full border border-border/50 bg-muted/60 px-2.5 py-1 text-[10px] text-muted-foreground">
                    English
                  </div>
                </div>
                <Button size="sm" className="w-full gap-2 text-xs font-semibold">
                  <Sparkles className="size-3.5" />
                  Generate content
                </Button>
              </div>

              <div className="space-y-3 border-t border-border/60 pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  <span>Output</span>
                  <span className="flex items-center gap-1 text-primary">
                    <span className="size-1 animate-pulse rounded-full bg-primary" />
                    <span className="size-1 animate-pulse rounded-full bg-primary/70 [animation-delay:160ms]" />
                    <span className="size-1 animate-pulse rounded-full bg-primary/40 [animation-delay:320ms]" />
                  </span>
                </div>
                <p className="text-[12.5px] leading-relaxed text-foreground/80">
                  <span className="font-semibold text-foreground">Subject:</span>{" "}
                  Your roadmap just got a lot shorter.
                </p>
                <div className="space-y-2" aria-hidden>
                  <div className="h-2 w-4/5 rounded-full bg-foreground/10" />
                  <div className="h-2 w-full rounded-full bg-foreground/10" />
                  <div className="h-2 w-3/4 rounded-full bg-foreground/10" />
                  <div className="h-2 w-full rounded-full bg-foreground/5" />
                  <div className="h-2 w-5/6 rounded-full bg-foreground/5" />
                  <div className="mt-3 h-2 w-2/3 rounded-full bg-primary/25" />
                </div>
              </div>
            </div>
          </div>

          {/* Floating proof cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.9 }}
            className="glass-soft absolute -left-4 top-1/3 hidden items-center gap-2.5 rounded-xl px-3 py-2.5 sm:flex lg:-left-12"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Gauge className="size-4" />
            </span>
            <div className="text-left">
              <div className="text-[13px] font-semibold leading-none">98% faster</div>
              <div className="mt-1 text-[10px] text-muted-foreground">vs. first drafts</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1 }}
            className="glass-soft absolute -right-4 bottom-10 hidden items-center gap-2.5 rounded-xl px-3 py-2.5 sm:flex lg:-right-12"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Layers className="size-4" />
            </span>
            <div className="text-left">
              <div className="text-[13px] font-semibold leading-none">500+ templates</div>
              <div className="mt-1 text-[10px] text-muted-foreground">across 30 categories</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
