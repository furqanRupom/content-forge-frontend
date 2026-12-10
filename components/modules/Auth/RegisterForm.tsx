"use client";

import { RegisterAction } from "@/app/(authGroup)/register/_action";
import Logo from "@/components/logo/LogoIcon";
import AppField from "@/components/shared/form/AppField";
import AppSubmitButton from "@/components/shared/form/AppSubmitButton";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { IRegisterPayload, registerZodSchema } from "@/zod/auth.validation";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { Eye, EyeOff, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

const perks = [
  "10 free AI generations every day",
  "Access to 50+ starter templates",
  "No credit card required",
];

const RegisterForm = () => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [email, setEmail] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (payload: IRegisterPayload) => RegisterAction(payload),
    onSuccess: (result: any) => {
      if (result?.success) {
        console.log(result.data);
        toast.success("Account created successfully! Welcome to ContentForge.");
      } else {
        router.push(`/verify-email?email=${email}`);
        toast.success("Account created! Please verify your email.");
      }
    },
    onError: (error: any) => {
      if (error?.message == "NEXT_REDIRECT") {
        toast.success("Account created successfully. Verify your email");
        router.push(`/verify-email?email=${email}`);
        return;
      }
      console.error(`Registration error: ${error.message}`);
      toast.error(error?.message || "Something went wrong. Please try again.");
    },
  });

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      setServerError(null);
      setEmail(value.email);
      try {
        const result = (await mutateAsync(value)) as any;

        if (!result.success) {
          setServerError(result.message || "Registration failed");
          return;
        }
      } catch (error: any) {
        console.error(`Registration error: ${error.message}`);
        setServerError(`Registration failed: ${error.message}`);
      }
    },
  });

  const handleGoogleAuthRedirect = () => {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    window.location.href = `${baseUrl}/auth/login/google`;
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16 sm:py-20">
      <div className="aurora opacity-60" aria-hidden />
      <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      <div className="noise-overlay" aria-hidden />

      <div className="relative z-10 grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1fr_1fr]">
        {/* Value panel */}
        <div className="hidden lg:block">
          <Logo />

          <h1 className="mt-10 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.035em] xl:text-[2.9rem]">
            Start forging{" "}
            <span className="font-serif italic text-primary">great content</span>{" "}
            today — free.
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Join 50,000+ creators who use ContentForge to write faster and
            publish smarter. Your first generation is waiting.
          </p>

          <ul className="mt-7 space-y-3">
            {perks.map((perk) => (
              <li
                key={perk}
                className="flex items-center gap-2.5 text-[13px] font-medium text-foreground/90"
              >
                <CheckCircle2 className="size-4 shrink-0 text-primary" />
                {perk}
              </li>
            ))}
          </ul>

          <figure className="glass-soft mt-9 max-w-md rounded-2xl p-5">
            <blockquote className="text-[13px] leading-relaxed text-foreground/85">
              “I wrote an entire email sequence in 20 minutes. ContentForge is
              the tool I wish I had three years ago.”
            </blockquote>
            <figcaption className="mt-4 flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                JK
              </span>
              <span>
                <span className="block text-xs font-semibold text-foreground">
                  Jamie Kim
                </span>
                <span className="block text-[10px] text-muted-foreground">
                  Content Strategist
                </span>
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Form panel */}
        <div className="glass-strong mx-auto w-full max-w-md rounded-3xl p-6 sm:p-8">
          <div className="mb-6 text-center lg:hidden">
            <Logo className="flex items-center justify-center" />
          </div>

          <div className="mb-6 text-center lg:text-left">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-foreground">
              Create your account
            </h2>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Free forever — upgrade when you&apos;re ready.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={handleGoogleAuthRedirect}
            className="h-10 w-full gap-2 text-[13px] font-medium"
          >
            <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Continue with Google
          </Button>

          <div className="relative my-5">
            <Separator className="bg-border/50" />
            <span className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 bg-card/0 px-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground backdrop-blur-sm">
              or with email
            </span>
          </div>

          <form
            method="POST"
            action="#"
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-4"
          >
            <form.Field name="name" validators={{ onChange: registerZodSchema?.shape?.name }}>
              {(field) => (
                <AppField
                  field={field}
                  label="Full name"
                  type="text"
                  placeholder="Jane Smith"
                  className="h-10 rounded-xl bg-background/40 text-[13px]"
                />
              )}
            </form.Field>

            <form.Field name="email" validators={{ onChange: registerZodSchema?.shape?.email }}>
              {(field) => (
                <AppField
                  field={field}
                  label="Email address"
                  type="email"
                  placeholder="you@company.com"
                  className="h-10 rounded-xl bg-background/40 text-[13px]"
                />
              )}
            </form.Field>

            <form.Field name="password" validators={{ onChange: registerZodSchema?.shape?.password }}>
              {(field) => (
                <AppField
                  field={field}
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  className="h-10 rounded-xl bg-background/40 text-[13px]"
                  append={
                    <Button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      variant="ghost"
                      size="icon"
                      className="mr-1 size-8 text-muted-foreground hover:text-foreground"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="size-3.5" aria-hidden="true" />
                      ) : (
                        <Eye className="size-3.5" aria-hidden="true" />
                      )}
                    </Button>
                  }
                />
              )}
            </form.Field>

            <p className="text-[10px] leading-relaxed text-muted-foreground">
              By creating an account you agree to our{" "}
              <Link href="/terms" className="font-medium text-primary underline-offset-2 hover:underline">
                Terms
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="font-medium text-primary underline-offset-2 hover:underline">
                Privacy Policy
              </Link>
              .
            </p>

            {serverError && (
              <Alert
                variant="destructive"
                className="rounded-xl border-destructive/20 bg-destructive/10 p-3"
              >
                <AlertDescription className="text-xs font-semibold leading-tight">
                  {serverError}
                </AlertDescription>
              </Alert>
            )}

            <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting] as const}>
              {([canSubmit, isSubmitting]) => (
                <AppSubmitButton
                  isPending={isSubmitting || isPending}
                  pendingLabel="Forging your account..."
                  disabled={!canSubmit}
                  className="h-10 gap-1.5"
                >
                  <span>Create free account</span>
                  <ArrowRight className="size-3.5" />
                </AppSubmitButton>
              )}
            </form.Subscribe>
          </form>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Sign in
            </Link>
          </p>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground/70">
            <Sparkles className="size-3 text-primary/60" />
            Join 50,000+ creators already forging
          </p>
        </div>
      </div>
    </main>
  );
};

export default RegisterForm;
