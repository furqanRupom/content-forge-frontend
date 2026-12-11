import { Metadata } from "next";
import { Zap, Target, Shield, Users, ArrowUpRight } from "lucide-react";
import CTASection from "@/components/home/Cta";
import Reveal, { RevealItem } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about the mission, values, and core team behind ContentForge AI - crafting specialized production tools for modern content creators.",
};

const values = [
  {
    icon: Target,
    title: "Accuracy over hype",
    description:
      "We build AI tools that actually work for real content needs - not demos that look good in screenshots but fail in production.",
  },
  {
    icon: Shield,
    title: "Privacy first",
    description:
      "Your content is yours. We never use your outputs to train models, never sell your data, and encrypt everything at rest.",
  },
  {
    icon: Users,
    title: "Built for creators",
    description:
      "Every feature is designed around the daily workflow of a real content creator - not an enterprise IT checklist.",
  },
  {
    icon: Zap,
    title: "Speed matters",
    description:
      "Content opportunity windows close fast. We optimize for sub-5-second generation so you can publish while ideas are hot.",
  },
];

const team = [
  {
    name: "Alex Morgan",
    role: "Co-founder & CEO",
    avatar: "AM",
    image:
      "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&crop=face",
    bio: "Former head of content at three Series B startups. Spent eight years writing copy before building tools to do it better.",
  },
  {
    name: "Riya Patel",
    role: "Co-founder & CTO",
    avatar: "RP",
    image:
      "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&crop=face",
    bio: "ML engineer who built recommendation systems at scale. Obsessed with making AI outputs feel human.",
  },
  {
    name: "Leo Strauss",
    role: "Head of Design",
    avatar: "LS",
    image:
      "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600&h=600&fit=crop&crop=face",
    bio: "Product designer with a background in editorial. Believes great tools get out of the writer's way.",
  },
];

const numbers = [
  { value: "2023", label: "Founded" },
  { value: "50K+", label: "Creators" },
  { value: "2.4M", label: "Pieces created" },
  { value: "4.9★", label: "Average rating" },
];

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden pt-32">
      <div className="page-glow" aria-hidden />
      <div className="pointer-events-none absolute -left-32 top-20 size-96 rounded-full bg-primary/[0.06] blur-[110px]" />
      <div className="pointer-events-none absolute -right-24 top-1/2 size-80 rounded-full bg-chart-2/[0.07] blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl py-10 text-center">
          <span className="eyebrow">Our mission</span>
          <h1 className="mt-5 text-balance text-4xl font-semibold tracking-[-0.035em] sm:text-6xl">
            We built the tool{" "}
            <span className="font-serif italic text-primary">we always wanted</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            ContentForge AI was born out of frustration with tools that
            overpromised and underdelivered. We are a small team of writers,
            engineers and designers who believe AI should amplify creative work  - 
            not replace the craft behind it.
          </p>
        </Reveal>

        <Reveal stagger staggerAmount={0.08} className="mb-20 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {values.map(({ icon: Icon, title, description }) => (
            <RevealItem key={title}>
              <div className="group relative h-full overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:bg-card/75">
                <div className="pointer-events-none absolute -right-8 -top-8 size-24 rounded-full bg-primary/[0.06] blur-2xl transition-colors group-hover:bg-primary/[0.12]" />
                <span className="mb-4 flex size-10 items-center justify-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
                  <Icon className="size-4" />
                </span>
                <h3 className="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{description}</p>
              </div>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal className="mb-8 text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
            The people
          </span>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">
            Behind <span className="font-serif italic text-primary">ContentForge</span>
          </h2>
        </Reveal>

        <Reveal stagger staggerAmount={0.08} className="mb-20 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {team.map((member) => (
            <RevealItem key={member.name}>
              <div className="group h-full rounded-2xl border border-border/60 bg-card/50 p-6 text-center backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:bg-card/75">
                <div className="mx-auto mb-4 size-16 overflow-hidden rounded-2xl border border-border/60 shadow-[0_16px_30px_-18px_color-mix(in_oklch,var(--primary)_80%,transparent)] ring-1 ring-background">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    decoding="async"
                    width={96}
                    height={96}
                    className="size-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="text-sm font-semibold tracking-tight text-foreground">{member.name}</h3>
                <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary">
                  {member.role}
                </p>
                <p className="mt-3 text-pretty text-xs leading-relaxed text-muted-foreground">
                  {member.bio}
                </p>
              </div>
            </RevealItem>
          ))}
        </Reveal>

        <Reveal className="mb-8">
          <div className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/60 p-8 backdrop-blur-xl sm:p-10">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
            <div className="mb-8 flex items-center justify-between gap-4">
              <h2 className="text-base font-semibold tracking-tight text-foreground">
                ContentForge by the numbers
              </h2>
              <ArrowUpRight className="size-4 text-muted-foreground/50" />
            </div>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {numbers.map(({ value, label }) => (
                <div key={label} className="flex flex-col items-center text-center">
                  <div className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl">
                    {value}
                  </div>
                  <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      <CTASection />
    </main>
  );
}
