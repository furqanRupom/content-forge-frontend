"use client";

import {
  Sparkles,
  LayoutTemplate,
  Zap,
  Star,
  BarChart3,
  Shield,
  RefreshCw,
  Globe,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import Reveal, { RevealItem } from "@/components/animations/Reveal";

const features = [
  {
    icon: Sparkles,
    title: "AI-powered generation",
    description:
      "Describe what you need and our AI produces high-quality, on-brand content in under 5 seconds - powered by the latest language models.",
  },
  {
    icon: LayoutTemplate,
    title: "500+ expert templates",
    description:
      "Skip the blank page with templates built by top copywriters across 30+ content categories.",
  },
  {
    icon: Star,
    title: "Favorites & collections",
    description: "Save your best outputs, organise by project, and reuse what works.",
  },
  {
    icon: Zap,
    title: "Instant regeneration",
    description:
      "Not quite right? Regenerate with one click, then tweak tone, length or style in seconds.",
  },
  {
    icon: BarChart3,
    title: "Generation dashboard",
    description:
      "Track every piece you have created, search your history and monitor usage at a glance.",
  },
  {
    icon: Shield,
    title: "Secure & private",
    description:
      "Your data is encrypted and never used to train AI models. What you create stays yours.",
  },
  {
    icon: RefreshCw,
    title: "Smart iterations",
    description:
      "Refine and iterate on generated content with follow-up prompts and context-aware edits.",
  },
  {
    icon: Globe,
    title: "Multi-language support",
    description:
      "Generate content in 25+ languages for global audiences without losing quality.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="section-shell relative overflow-hidden py-20 sm:py-24">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">
            <Sparkles className="size-3.5" />
            Everything you need
          </span>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-[2.75rem]">
            Built for creators who refuse to{" "}
            <span className="font-serif italic text-primary">slow down</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            From first draft to final copy, ContentForge handles every step of
            the workflow so you can spend your energy on ideas, not execution.
          </p>
        </Reveal>

        <Reveal stagger staggerAmount={0.06} className="grid auto-rows-[minmax(180px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <RevealItem className="sm:col-span-2 lg:row-span-2">
            <FeatureCard feature={features[0]} isHero />
          </RevealItem>
          <RevealItem>
            <FeatureCard feature={features[1]} />
          </RevealItem>
          <RevealItem>
            <FeatureCard feature={features[2]} />
          </RevealItem>
          <RevealItem>
            <FeatureCard feature={features[3]} />
          </RevealItem>
          <RevealItem className="lg:row-span-2">
            <FeatureCard feature={features[4]} isHero />
          </RevealItem>
          <RevealItem>
            <FeatureCard feature={features[5]} />
          </RevealItem>
          <RevealItem>
            <FeatureCard feature={features[6]} />
          </RevealItem>
          <RevealItem>
            <FeatureCard feature={features[7]} />
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  isHero = false,
}: {
  feature: (typeof features)[number];
  isHero?: boolean;
}) {
  const Icon = feature.icon;

  return (
    <div
      className={cn(
        "group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-border/70 bg-card/60 p-5 shadow-[0_18px_40px_-34px_color-mix(in_oklch,var(--foreground)_45%,transparent)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_26px_60px_-36px_color-mix(in_oklch,var(--primary)_55%,transparent)]",
        isHero && "bg-card/75 p-6",
      )}
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full bg-primary/[0.07] blur-2xl transition-opacity duration-300 group-hover:bg-primary/[0.12]"
        aria-hidden
      />

      <div className="relative z-10 flex items-start justify-between">
        <span
          className={cn(
            "flex items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15",
            isHero ? "size-11" : "size-9",
          )}
        >
          <Icon className={isHero ? "size-5" : "size-4"} />
        </span>
        <ArrowUpRight className="size-4 text-muted-foreground/40 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary group-hover:opacity-100" />
      </div>

      <div className="relative z-10 mt-5">
        <h3
          className={cn(
            "font-semibold tracking-tight text-foreground",
            isHero ? "text-lg" : "text-sm",
          )}
        >
          {feature.title}
        </h3>
        <p
          className={cn(
            "mt-1.5 text-muted-foreground",
            isHero
              ? "max-w-md text-[13px] leading-relaxed sm:text-sm"
              : "text-xs leading-relaxed",
          )}
        >
          {feature.description}
        </p>
      </div>

      {isHero && (
        <div className="relative z-10 mt-6 flex items-center gap-2" aria-hidden>
          <div className="flex h-7 items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-2.5 text-[10px] font-medium text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" />
            Generating
          </div>
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/5">
            <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-primary/40 to-primary" />
          </div>
        </div>
      )}
    </div>
  );
}
