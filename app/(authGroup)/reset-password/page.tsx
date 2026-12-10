import { Suspense } from "react";
import AuthShell from "@/components/modules/Auth/AuthShell";
import ResetPasswordForm from "@/components/modules/Auth/ResetPasswordForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Reset Password",
  description: "Create a new password for your ContentForge AI account.",
};

export default function ResetPasswordPage() {
  return (
    <AuthShell
      eyebrow="Secure reset"
      title="Set a new password"
      subtitle="Enter the six-digit code from your inbox, then choose a strong new password."
    >
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center space-y-4 py-8">
            <div className="size-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            <p className="text-xs text-muted-foreground">Preparing secure form…</p>
          </div>
        }
      >
        <ResetPasswordForm />
      </Suspense>
    </AuthShell>
  );
}
