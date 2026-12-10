"use client";

import { LayoutTemplate, Sparkles, Download } from "lucide-react";
import Reveal, { RevealItem } from "@/components/animations/Reveal";

const steps = [
  {
    step: "01",
    icon: LayoutTemplate,
    title: "Pick a template",
    description:
      "Choose from 500+ templates built for every content type — or start from a blank prompt. Filter by goal, format or industry.",
  },
  {
    step: "02",
    icon: Sparkles,
    title: "Describe your needs",
    description:
      "Tell the AI your topic, tone, audience and key details. The more you share, the better the output. Takes ten seconds.",
  },
  {
    step: "03",
    icon: Download,
    title: "Export & publish",
    description:
      "Get polished content instantly. Edit inline, regenerate sections, save favourites or export straight into your tools.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-muted/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow">How it works</span>
          <h2 className="mt-4 text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            From idea to publish in{" "}
            <span className="font-serif italic text-primary">three steps</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
            No learning curve, no tutorials. Open ContentForge, describe what you
            need, and your content is ready.
          </p>
        </Reveal>

        <Reveal stagger staggerAmount={0.12} className="relative grid grid-cols-1 gap-5 md:grid-cols-3">
          <div
            className="pointer-events-none absolute left-[16.66%] right-[16.66%] top-7 hidden border-t border-dashed border-border/70 md:block"
            aria-hidden
          />

          {steps.map(({ step, icon: Icon, title, description }) => (
            <RevealItem key={step}>
              <div className="group relative flex h-full flex-col items-center rounded-2xl border border-border/60 bg-card/40 px-6 py-8 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:bg-card/70">
                <div className="relative mb-5">
                  <div className="absolute inset-0 rounded-2xl bg-primary/15 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="relative flex size-14 items-center justify-center rounded-2xl border border-border/70 bg-background/80 shadow-sm transition-colors group-hover:border-primary/30">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <span className="absolute -right-1.5 -top-1.5 flex size-6 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground shadow-sm">
                    {step}
                  </span>
                </div>

                <h3 className="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
                <p className="mt-2 max-w-xs text-pretty text-xs leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
