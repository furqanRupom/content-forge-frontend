import { Metadata } from "next";
import { HelpCircle, Plus } from "lucide-react";
import PricingSection from "@/components/home/Pricing";
import CTASection from "@/components/home/Cta";
import Reveal from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "Explore our plans and transparent platform guidelines. Get started instantly with our production-ready free generation tier.",
};

const faqs = [
  {
    q: "Is ContentForge AI really free right now?",
    a: "Yes. Our core platform features and starter templates are completely free to use. We are currently scaling our infrastructure and plan to introduce advanced Pro and Team tiers later on.",
  },
  {
    q: "What counts as a generation?",
    a: "Each time you process or generate text from a prompt or structural template, it counts as a single generation. Regenerating or tweaking an output also uses one generation credit.",
  },
  {
    q: "Do unused daily generations roll over?",
    a: "No, unused daily free generation allowances reset at midnight UTC every day and do not accumulate or roll over into the next day.",
  },
  {
    q: "Do I need to link a credit card to get started?",
    a: "Not at all. You can authenticate directly using your email, Google or GitHub profile. No billing information or credit cards are collected.",
  },
  {
    q: "Is my generated content private?",
    a: "Absolutely. Your data and written outputs are encrypted both at rest and in transit. We strictly enforce a policy that never uses your personal inputs or copy models to train public AI sets.",
  },
];

export default function PricingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background pt-24">
      <div className="page-glow" aria-hidden />
      <div className="pointer-events-none absolute left-1/2 top-0 size-96 -translate-x-1/2 rounded-full bg-primary/[0.06] blur-[110px]" />

      <PricingSection />

      <section className="relative z-10 border-t border-border/50 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Reveal className="mb-10 text-center">
            <span className="eyebrow">
              <HelpCircle className="size-3.5" />
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Questions?{" "}
              <span className="font-serif italic text-primary">Answered.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Everything you need to know before you start writing.
            </p>
          </Reveal>

          <Reveal stagger staggerAmount={0.06} className="space-y-3">
            {faqs.map((faq) => (
              <div
                key={faq.q}
                data-reveal-item
                className="group overflow-hidden rounded-2xl border border-border/60 bg-card/50 backdrop-blur-xl transition-colors hover:border-primary/25"
              >
                <details className="group/faq">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[13px] font-semibold tracking-tight text-foreground [&::-webkit-details-marker]:hidden">
                    {faq.q}
                    <Plus className="size-4 shrink-0 text-primary transition-transform duration-300 group-open/faq:rotate-45" />
                  </summary>
                  <p className="max-w-2xl px-5 pb-5 text-xs leading-relaxed text-muted-foreground">
                    {faq.a}
                  </p>
                </details>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <CTASection />
    </main>
  );
}
