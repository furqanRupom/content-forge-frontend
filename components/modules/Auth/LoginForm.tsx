"use client";

import { loginAction } from "@/app/(authGroup)/login/_action";
import Logo from "@/components/logo/LogoIcon";
import AppField from "@/components/shared/form/AppField";
import AppSubmitButton from "@/components/shared/form/AppSubmitButton";

import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ILoginPayload, loginZodSchema } from "@/zod/auth.validation";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { Eye, EyeOff, ArrowRight, Sparkles, UserCog, User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface LoginFormProps {
  redirectPath?: string;
}

const stats = [
  { value: "2.4M", label: "pieces forged" },
  { value: "500+", label: "templates" },
  { value: "< 5s", label: "per generation" },
];

const LoginForm = ({ redirectPath }: LoginFormProps) => {
  const [serverError, setServerError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (payload: ILoginPayload) => loginAction(payload, redirectPath),
    onSuccess: (result: any) => {
      if (result?.success) {
        toast.success("Signed in successfully! Welcome back.");
        router.push("/dashboard");
      } else {
        toast.success("Signed in successfully! Welcome back.");
        router.push("/dashboard");
      }
    },
    onError: (error: any) => {
      if (error?.digest?.startsWith("NEXT_REDIRECT")) {
        toast.success("Welcome! verify your email to continue");
        return;
      }
      console.error(`Login failed: ${error.message}`);
      toast.error(error?.message || "Something went wrong. Please try again.");
    },
  });

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async ({ value }) => {
      setServerError(null);
      try {
        const result = (await mutateAsync(value)) as any;
        if (!result.success) {
          setServerError(result.message || "Login failed");
          return;
        }
      } catch (error: any) {
        console.error(`Login failed: ${error.message}`);
        setServerError(`Login failed: ${error.message}`);
      }
    },
  });

  const handleGoogleAuthRedirect = () => {
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
    window.location.href = `${baseUrl}/auth/login/google`;
  };

  const fillDemoCredentials = (role: "manager" | "user") => {
    if (role === "manager") {
      form.setFieldValue("email", "content-forge@manager.com");
      form.setFieldValue("password", "CFManager@12345");
    } else {
      form.setFieldValue("email", "cimitaj421@lovadio.com");
      form.setFieldValue("password", "jane12345");
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-16 sm:py-20">
      <div className="aurora opacity-60" aria-hidden />
      <div className="absolute inset-0 grid-bg opacity-30 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      <div className="noise-overlay" aria-hidden />

      <div className="relative z-10 grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Story panel */}
        <div className="hidden lg:block">
          <Logo />
          <h1 className="mt-10 text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.035em] xl:text-5xl">
            Welcome back to your{" "}
            <span className="font-serif italic text-primary">writing studio.</span>
          </h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
            Pick up where you left off. Your templates, history and drafts are
            ready when you are.
          </p>

          <div className="mt-10 grid max-w-md grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-border/60 bg-card/40 px-4 py-3 backdrop-blur-xl"
              >
                <div className="text-lg font-semibold tracking-tight text-foreground">
                  {stat.value}
                </div>
                <div className="mt-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          <figure className="glass-soft mt-8 max-w-md rounded-2xl p-5">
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
          <div className="mb-7 text-center lg:hidden">
            <Logo className="flex items-center justify-center" />
          </div>

          <div className="mb-6 text-center lg:text-left">
            <h2 className="text-2xl font-semibold tracking-[-0.03em] text-foreground">
              Sign in
            </h2>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Continue to your ContentForge workspace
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
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              e.stopPropagation();
              form.handleSubmit();
            }}
            className="space-y-4"
          >
            <form.Field name="email" validators={{ onChange: loginZodSchema.shape.email }}>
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

            <form.Field name="password" validators={{ onChange: loginZodSchema.shape.password }}>
              {(field) => (
                <AppField
                  field={field}
                  label="Password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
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
                      {showPassword ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
                    </Button>
                  }
                />
              )}
            </form.Field>

            <div className="-mt-1 text-right">
              <Link
                href="/forgot-password"
                className="text-[11px] font-semibold text-primary underline-offset-4 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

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
                  pendingLabel="Signing in to workspace..."
                  disabled={!canSubmit}
                  className="h-10 w-full gap-1.5"
                >
                  <span>Sign in</span>
                  <ArrowRight className="size-3.5" />
                </AppSubmitButton>
              )}
            </form.Subscribe>
          </form>

          <div className="mt-6 rounded-xl border border-dashed border-border/70 bg-muted/20 p-2">
            <p className="mb-2 px-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              Demo access
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              <Button
                type="button"
                variant="ghost"
                onClick={() => fillDemoCredentials("manager")}
                className="h-8 gap-1.5 rounded-lg border border-border/40 bg-background/40 text-[10px] font-semibold"
              >
                <UserCog className="size-3" />
                Manager
              </Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => fillDemoCredentials("user")}
                className="h-8 gap-1.5 rounded-lg border border-border/40 bg-background/40 text-[10px] font-semibold"
              >
                <User className="size-3" />
                User
              </Button>
            </div>
          </div>

          <p className="mt-6 text-center text-xs text-muted-foreground">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Create one free
            </Link>
          </p>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-muted-foreground/70">
            <Sparkles className="size-3 text-primary/60" />
            Free while ContentForge is in beta
          </p>
        </div>
      </div>
    </main>
  );
};

export default LoginForm;
