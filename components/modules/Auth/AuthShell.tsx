import Logo from "@/components/logo/LogoIcon";
import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

type AuthShellProps = {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  eyebrow?: string;
};

/**
 * Shared frame for the smaller auth flows (forgot / reset / verify).
 * Keeps those pages visually consistent with the split-screen login & register.
 */
export default function AuthShell({ title, subtitle, children, eyebrow }: AuthShellProps) {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16 sm:py-20">
      <div className="aurora opacity-60" aria-hidden />
      <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      <div className="noise-overlay" aria-hidden />

      <div className="relative z-10 w-full max-w-md">
        <div className="glass-strong rounded-3xl p-6 sm:p-8">
          <div className="mb-7 text-center">
            <Logo className="flex items-center justify-center" />
          </div>

          <div className="mb-6 text-center">
            {eyebrow && (
              <span className="eyebrow mb-3">
                <Sparkles className="size-3" />
                {eyebrow}
              </span>
            )}
            <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground">
              {title}
            </h1>
            <p className="mx-auto mt-2 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {subtitle}
            </p>
          </div>

          {children}
        </div>

        <p className="mt-6 text-center">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3" />
            Back to sign in
          </Link>
        </p>
      </div>
    </main>
  );
}
