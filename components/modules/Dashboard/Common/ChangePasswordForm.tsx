"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { ArrowRight, Eye, EyeOff, Sparkles } from "lucide-react";
import { toast } from "sonner";

import AppField from "@/components/shared/form/AppField";
import AppSubmitButton from "@/components/shared/form/AppSubmitButton";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

import { IChangePasswordPayload, changePasswordZodSchema } from "@/zod/auth.validation";
import { ChangePasswordAction } from "@/app/(dashboard)/(commonProtectedLayout)/change-password/_action";

export default function ChangePasswordForm() {
  const router = useRouter();
  const [showCurrentPass, setShowCurrentPass] = useState(false);
  const [showNewPass, setShowNewPass] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const { mutateAsync, isPending } = useMutation({
    mutationFn: (payload: IChangePasswordPayload) => ChangePasswordAction(payload),
  });

  const form = useForm({
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    validators: {
      onChange: ({ value }) => {
        if (value.newPassword !== value.confirmPassword) {
          return { form: "New passwords do not match" };
        }
        if (value.currentPassword && value.currentPassword === value.newPassword) {
          return { form: "New password cannot be identical to your current password" };
        }
        return undefined;
      },
    },
    onSubmit: async ({ value }) => {
      setServerError(null);

      try {
        const result = (await mutateAsync({
          currentPassword: value.currentPassword,
          newPassword: value.newPassword,
        })) as any;

        if (!result.success) {
          setServerError(result.message || "Failed to update credentials registry.");
          return;
        }

        toast.success("Security credentials updated successfully!");
        form.reset();
        router.push("/profile");
      } catch (error: any) {
        console.error(`Change Password runtime catch hit: ${error.message}`);
        setServerError(error.message || "An unexpected systemic exception occurred.");
      }
    },
  });

  const passwordToggle = (
    visible: boolean,
    onToggle: () => void,
    label: string,
  ) => (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      onClick={onToggle}
      className="mr-1 size-8 text-muted-foreground hover:text-foreground"
      aria-label={label}
    >
      {visible ? <EyeOff className="size-3.5" /> : <Eye className="size-3.5" />}
    </Button>
  );

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className="w-full space-y-6"
    >
      <form.Field
        name="currentPassword"
        validators={{ onChange: changePasswordZodSchema.shape.currentPassword }}
      >
        {(field) => (
          <AppField
            field={field}
            label="Current password"
            type={showCurrentPass ? "text" : "password"}
            placeholder="Enter your current account password"
            className="h-10 rounded-xl bg-background/40 text-[13px]"
            append={passwordToggle(
              showCurrentPass,
              () => setShowCurrentPass((prev) => !prev),
              "Toggle current password visibility",
            )}
          />
        )}
      </form.Field>

      <div className="grid grid-cols-1 items-start gap-5 md:grid-cols-2">
        <form.Field
          name="newPassword"
          validators={{ onChange: changePasswordZodSchema.shape.newPassword }}
        >
          {(field) => (
            <AppField
              field={field}
              label="New password"
              type={showNewPass ? "text" : "password"}
              placeholder="Minimum 8 characters"
              className="h-10 rounded-xl bg-background/40 text-[13px]"
              append={passwordToggle(
                showNewPass,
                () => setShowNewPass((prev) => !prev),
                "Toggle new password visibility",
              )}
            />
          )}
        </form.Field>

        <form.Field name="confirmPassword">
          {(field) => (
            <AppField
              field={field}
              label="Confirm new password"
              type="password"
              placeholder="Re-enter your new password"
              className="h-10 rounded-xl bg-background/40 text-[13px]"
            />
          )}
        </form.Field>
      </div>

      {(serverError || form.state.errors.length > 0) && (
        <Alert variant="destructive" className="rounded-xl border-destructive/20 bg-destructive/10 p-3">
          <AlertDescription className="text-xs font-semibold leading-tight">
            {serverError || form.state.errors.join(", ")}
          </AlertDescription>
        </Alert>
      )}

      <Separator className="bg-border/50" />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex max-w-md items-center gap-2 text-[11px] text-muted-foreground">
          <Sparkles className="size-3.5 shrink-0 text-primary" />
          <span>Confirm your entries match the rules before submitting.</span>
        </div>

        <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting] as const}>
          {([canSubmit, isSubmitting]) => (
            <AppSubmitButton
              isPending={isSubmitting || isPending}
              pendingLabel="Updating credentials…"
              disabled={!canSubmit}
              className="h-10 w-full gap-1.5 px-6 sm:w-auto sm:min-w-[210px]"
            >
              <span>Update password</span>
              <ArrowRight className="size-3.5" />
            </AppSubmitButton>
          )}
        </form.Subscribe>
      </div>
    </form>
  );
}
