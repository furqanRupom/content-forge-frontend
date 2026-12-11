"use client";

import { Users, FileText, Zap, Globe, Quote } from "lucide-react";
import Reveal, { RevealItem } from "@/components/animations/Reveal";

const stats = [
  { value: "50K+", label: "Active creators", icon: Users },
  { value: "2.4M", label: "Pieces generated", icon: FileText },
  { value: "< 5s", label: "Average generation", icon: Zap },
  { value: "25+", label: "Languages supported", icon: Globe },
];

const testimonials = [
  {
    quote:
      "ContentForge cut our content production time by 80%. What used to take our team a full day now takes an hour.",
    author: "Sarah Chen",
    role: "Head of Marketing",
    company: "Vesper Labs",
    avatar: "SC",
    image:
      "https://images.pexels.com/photos/8727530/pexels-photo-8727530.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&crop=face",
  },
  {
    quote:
      "The template quality is unreal. I generated three months of email campaigns in an afternoon. My agency clients are blown away.",
    author: "Marcus Reid",
    role: "Freelance Copywriter",
    company: "Independent",
    avatar: "MR",
    image:
      "https://images.pexels.com/photos/5906433/pexels-photo-5906433.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&crop=face",
  },
  {
    quote:
      "Finally an AI writing tool that understands context. The outputs actually sound like my brand, not a robot.",
    author: "Priya Nair",
    role: "Founder",
    company: "Bloom Commerce",
    avatar: "PN",
    image:
      "https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&crop=face",
  },
];

export default function SocialProofSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20">
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-[46rem] -translate-x-1/2 rounded-full bg-primary/[0.06] blur-[110px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal stagger staggerAmount={0.08} className="mb-16 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map(({ value, label, icon: Icon }) => (
            <RevealItem key={label}>
              <div className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-5 text-center backdrop-blur-xl transition-colors duration-300 hover:border-primary/30">
                <div className="mx-auto mb-3 flex size-9 items-center justify-center rounded-xl border border-primary/10 bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                  <Icon className="size-4" />
                </div>
                <div className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {value}
                </div>
                <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {label}
                </div>
              </div>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal className="mb-10 text-center">
          <span className="eyebrow">What creators say</span>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
            Trusted by{" "}
            <span className="font-serif italic text-primary">50,000+ teams</span>
          </h2>
        </Reveal>

        <Reveal stagger staggerAmount={0.09} className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <RevealItem key={t.author}>
              <figure className="group relative flex h-full flex-col justify-between gap-6 rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:bg-card/75">
                <Quote className="absolute right-5 top-5 size-8 text-primary/10 transition-colors group-hover:text-primary/20" aria-hidden />
                <blockquote className="relative z-10 text-pretty text-[13px] leading-relaxed text-foreground/85 sm:text-sm">
                  {t.quote}
                </blockquote>

                <figcaption className="flex items-center gap-3 border-t border-border/60 pt-4">
                  <img
                    src={t.image}
                    alt={t.author}
                    loading="lazy"
                    decoding="async"
                    width={48}
                    height={48}
                    className="size-10 shrink-0 rounded-full border border-border/60 object-cover object-center shadow-sm ring-1 ring-background"
                  />
                  <div>
                    <div className="text-[13px] font-semibold tracking-tight text-foreground">
                      {t.author}
                    </div>
                    <div className="mt-0.5 text-[11px] text-muted-foreground">
                      {t.role} · {t.company}
                    </div>
                  </div>
                </figcaption>
              </figure>
            </RevealItem>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
