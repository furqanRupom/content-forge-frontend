import { Suspense } from "react";
import AuthShell from "@/components/modules/Auth/AuthShell";
import VerifyEmailForm from "@/components/modules/Auth/VerifyEmailForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verify Email",
  description:
    "Verify your email address to secure your ContentForge AI account and complete your registration.",
};

export default function VerifyEmailPage() {
  return (
    <AuthShell
      eyebrow="One last step"
      title="Verify your email"
      subtitle="We sent a six-digit code to your inbox. Enter it below to activate your account."
    >
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center space-y-4 py-6">
            <div className="size-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <p className="text-xs text-muted-foreground">Loading secure code engine…</p>
          </div>
        }
      >
        <VerifyEmailForm />
      </Suspense>
    </AuthShell>
  );
}
