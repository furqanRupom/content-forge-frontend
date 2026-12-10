"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Zap, Sparkles } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Reveal, { RevealItem } from "@/components/animations/Reveal";

const plans = [
  {
    name: "Early Bird Beta",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description:
      "Get unlimited access to every premium feature, completely free during our beta phase.",
    cta: "Claim free unlimited access",
    ctaHref: "/register",
    featured: true,
    badge: "Limited-time free offer",
    features: [
      "Unlimited AI generations",
      "All 500+ templates unlocked",
      "All content types & professional tones",
      "Priority production generation speed",
      "Custom favorites & collections",
      "Full context-aware workspace history",
      "Export directly to PDF / DOCX",
      "Priority email support",
    ],
  },
  {
    name: "Future Pro",
    monthlyPrice: 19,
    yearlyPrice: 14,
    description:
      "Planned cost structure for individual creators with a regular publishing cadence.",
    cta: "Included in free access",
    ctaHref: "/register",
    featured: false,
    features: [
      "Unlimited AI generations",
      "Standard individual templates",
      "Standard tones & models",
      "Regular processing speed",
      "History tracking logs",
    ],
  },
  {
    name: "Future Team",
    monthlyPrice: 49,
    yearlyPrice: 37,
    description:
      "Planned cost structure for agencies and multi-user content teams.",
    cta: "Included in free access",
    ctaHref: "/register",
    featured: false,
    features: [
      "Everything in Pro",
      "Up to 5 synced workspace seats",
      "Shared template library controls",
      "Centralized analytics dashboard",
      "Custom brand voice profiles",
    ],
  },
];

export default function PricingSection() {
  const [showFuturePricing, setShowFuturePricing] = useState(false);

  return (
    <section id="pricing" className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute -right-40 top-0 size-[28rem] rounded-full bg-primary/[0.06] blur-[110px]" />
      <div className="pointer-events-none absolute -left-24 bottom-0 size-80 rounded-full bg-primary/[0.05] blur-[90px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-10 max-w-2xl text-center">
          <span className="eyebrow">
            <Zap className="size-3.5" />
            Simple pricing
          </span>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Premium generation,{" "}
            <span className="font-serif italic text-primary">100% free</span>
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground">
            ContentForge is completely free while we build out the roadmap.
            Create without limits — no credit card, no trial clock.
          </p>

          <div className="mt-7 inline-flex items-center gap-3 rounded-full border border-border/70 bg-card/60 px-4 py-2 shadow-sm backdrop-blur-xl">
            <span
              className={cn(
                "text-[11px] font-semibold uppercase tracking-wider transition-colors",
                !showFuturePricing ? "text-primary" : "text-muted-foreground",
              )}
            >
              Current beta
            </span>
            <Switch
              checked={showFuturePricing}
              onCheckedChange={setShowFuturePricing}
              className="data-[state=checked]:bg-primary"
              aria-label="Preview future pricing tiers"
            />
            <span
              className={cn(
                "flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider transition-colors",
                showFuturePricing ? "text-primary" : "text-muted-foreground",
              )}
            >
              Future tiers
              <Badge className="h-4 rounded-full border-0 bg-primary/10 px-1.5 text-[9px] font-bold tracking-normal text-primary">
                Preview
              </Badge>
            </span>
          </div>
        </Reveal>

        <Reveal stagger staggerAmount={0.1} className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-4 md:grid-cols-3">
          {plans.map((plan) => {
            if (!showFuturePricing && !plan.featured) return null;

            return (
              <RevealItem
                key={plan.name}
                className={cn(
                  plan.featured && !showFuturePricing && "md:col-span-3",
                )}
              >
                <div
                  className={cn(
                    "relative flex flex-col gap-5 overflow-hidden rounded-2xl border p-6 backdrop-blur-xl transition-all duration-300",
                    plan.featured
                      ? "border-primary/40 bg-card/80 shadow-[0_30px_80px_-40px_color-mix(in_oklch,var(--primary)_65%,transparent)]"
                      : "border-border/60 bg-card/40 hover:border-primary/20 hover:bg-card/60",
                  )}
                >
                  {plan.featured && (
                    <>
                      <div
                        className="pointer-events-none absolute -right-16 -top-20 size-52 rounded-full bg-primary/15 blur-3xl"
                        aria-hidden
                      />
                      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
                    </>
                  )}

                  <div className="relative z-10">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold tracking-tight text-foreground">
                        {plan.name}
                      </span>
                      {plan.featured && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/12 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-primary">
                          <Sparkles className="size-2.5" />
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {plan.description}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-end gap-1.5 border-y border-border/50 py-4">
                    <span className="text-4xl font-semibold tracking-[-0.04em] text-foreground">
                      ${showFuturePricing ? plan.monthlyPrice : 0}
                    </span>
                    <span className="pb-1 text-xs text-muted-foreground">
                      {plan.monthlyPrice === 0 || !showFuturePricing
                        ? "/ free forever"
                        : "/ month, planned"}
                    </span>
                  </div>

                  <Link href={plan.ctaHref} className="relative z-10 block">
                    <Button
                      className={cn(
                        "h-10 w-full text-xs font-semibold",
                        !plan.featured &&
                          "border border-border/50 bg-muted/40 text-muted-foreground hover:text-foreground",
                      )}
                      variant={plan.featured ? "default" : "ghost"}
                    >
                      {plan.cta}
                    </Button>
                  </Link>

                  <ul className="relative z-10 space-y-2.5">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-xs">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-primary" />
                        <span className="leading-normal text-foreground/80">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealItem>
            );
          })}
        </Reveal>

        <p className="mx-auto mt-8 max-w-md text-balance text-center text-[11px] leading-relaxed text-muted-foreground">
          All active beta profiles keep grandfathered priority access, even after
          future plans roll out.
        </p>
      </div>
    </section>
  );
}
