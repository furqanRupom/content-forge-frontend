import AuthShell from "@/components/modules/Auth/AuthShell";
import ForgotPasswordForm from "@/components/modules/Auth/ForgotPasswordForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Forgot Password",
  description:
    "Enter your email to receive instructions on how to reset your ContentForge AI account password.",
};

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account recovery"
      title="Forgot password"
      subtitle="We will help you get back into your workspace in a couple of steps."
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
