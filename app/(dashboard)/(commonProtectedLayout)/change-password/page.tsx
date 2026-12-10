import type { Metadata } from "next";
import { KeyRound, ShieldAlert, Lock } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import ChangePasswordForm from "@/components/modules/Dashboard/Common/ChangePasswordForm";

export const metadata: Metadata = {
  title: "Security & Credentials",
  description: "Securely modify your personal authentication profile access records",
};

const rules = [
  <>Must be at least <b>8 characters</b> in length.</>,
  <>Cannot match previous authorization configurations.</>,
  <>Avoid common identifiers or local text combinations.</>,
];

export default function ChangePasswordPage() {
  return (
    <main className="animate-page-in space-y-6">
      {/* Header */}
      <div className="border-b border-border/50 pb-5">
        <span className="eyebrow">
          <Lock className="size-3" />
          Security
        </span>
        <h1 className="mt-4 text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
          Account <span className="font-serif italic text-primary">security</span>
        </h1>
        <p className="mt-1.5 max-w-2xl text-[13px] text-muted-foreground">
          Update your security tokens, manage authorization passwords, and verify
          credential integrity.
        </p>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Guidance panel */}
        <div className="space-y-5 lg:col-span-1">
          <div className="rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-xl">
            <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-foreground">
              <Lock className="size-4 text-primary" /> Password requirements
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              To guarantee full identity protection across the platform, confirm
              that your updated access phrases follow these practices:
            </p>

            <Separator className="my-4 bg-border/50" />

            <ul className="space-y-2.5 text-xs text-muted-foreground">
              {rules.map((rule, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-start gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/[0.06] p-5">
            <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-500" />
            <div className="space-y-1">
              <h4 className="text-xs font-semibold text-foreground">Session warning</h4>
              <p className="text-[11px] leading-relaxed text-muted-foreground">
                Updating your password refreshes active cookie verification hashes.
                Be prepared to log back into secondary machines if prompted.
              </p>
            </div>
          </div>
        </div>

        {/* Form panel */}
        <div className="lg:col-span-2">
          <div className="rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-xl sm:p-8">
            <div className="mb-6 flex items-center gap-2 border-b border-border/50 pb-2.5">
              <KeyRound className="size-4 text-primary" />
              <h3 className="text-xs font-semibold uppercase tracking-wider text-foreground">
                Modify access credentials
              </h3>
            </div>

            <ChangePasswordForm />
          </div>
        </div>
      </div>
    </main>
  );
}
