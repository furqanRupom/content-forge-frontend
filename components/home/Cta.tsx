"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import Reveal from "@/components/animations/Reveal";

export default function CTASection() {
  return (
    <section className="relative overflow-hidden pb-24 pt-10">
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12">
            <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent)]" />
            <div className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/20 blur-[90px]" />
            <div className="pointer-events-none absolute -bottom-20 right-0 size-60 rounded-full bg-chart-2/15 blur-[80px]" />

            <div className="relative z-10">
              <div className="mx-auto mb-6 flex size-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_40px_-12px_color-mix(in_oklch,var(--primary)_70%,transparent)]">
                <Sparkles className="size-5" />
              </div>

              <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-[-0.03em] sm:text-4xl md:text-[2.75rem]">
                Ready to forge your{" "}
                <span className="font-serif italic text-primary">best content yet?</span>
              </h2>

              <p className="mx-auto mt-4 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground">
                Join thousands of creators using ContentForge to write faster and
                bypass the blank page. Unlimited access, entirely free during launch.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/register" className="w-full sm:w-auto">
                  <Button size="lg" className="group h-11 w-full gap-2 px-6 text-sm font-semibold sm:w-auto">
                    Start forging free
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </Link>
                <Link href="/templates" className="w-full sm:w-auto">
                  <Button
                    variant="outline"
                    size="lg"
                    className="h-11 w-full px-5 text-sm sm:w-auto"
                  >
                    Browse templates
                  </Button>
                </Link>
              </div>

              <p className="mt-5 text-[11px] text-muted-foreground">
                No credit card · Cancel anytime · 500+ templates included
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
