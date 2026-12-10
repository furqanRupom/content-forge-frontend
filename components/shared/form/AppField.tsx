"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import type { AnyFieldApi } from "@tanstack/react-form";
import React from "react";

const getErrorMessage = (error: unknown): string => {
  if (typeof error === "string") return error;

  if (error && typeof error === "object") {
    if ("message" in error && typeof error.message === "string") {
      return error.message;
    }
  }

  return String(error);
};

type AppFieldProps = {
  field: AnyFieldApi;
  label: string;
  type?: "text" | "email" | "password" | "number" | "date" | "time";
  placeholder?: string;
  append?: React.ReactNode;
  prepend?: React.ReactNode;
  /** Styles applied to the input element. */
  className?: string;
  /** Styles applied to the outer wrapper. */
  wrapperClassName?: string;
  disabled?: boolean;
};

const AppField = ({
  field,
  label,
  type = "text",
  placeholder,
  append,
  prepend,
  className,
  wrapperClassName,
  disabled = false,
}: AppFieldProps) => {
  const firstError =
    field.state.meta.isTouched && field.state.meta.errors.length > 0
      ? getErrorMessage(field.state.meta.errors[0])
      : null;

  const hasError = firstError !== null;

  return (
    <div className={cn("w-full space-y-1.5", wrapperClassName)}>
      <Label
        htmlFor={field.name}
        className={cn(
          "text-[11px] font-semibold uppercase tracking-wide text-muted-foreground transition-colors",
          hasError && "text-destructive",
        )}
      >
        {label}
      </Label>

      <div className="flex flex-col space-y-1">
        <div className="relative flex w-full items-center">
          {prepend && (
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-3 text-muted-foreground">
              {prepend}
            </div>
          )}

          <Input
            id={field.name}
            name={field.name}
            type={type}
            value={field.state.value ?? ""}
            placeholder={placeholder}
            onBlur={field.handleBlur}
            onChange={(e) => field.handleChange(e.target.value)}
            disabled={disabled}
            aria-invalid={hasError}
            aria-describedby={hasError ? `${field.name}-error` : undefined}
            className={cn(
              "h-10 w-full rounded-xl bg-background/40 text-[13px]",
              prepend && "pl-9",
              append && "pr-10",
              hasError &&
                "border-destructive bg-destructive/5 focus-visible:border-destructive focus-visible:ring-destructive/20",
              className,
            )}
          />

          {append && (
            <div className="absolute inset-y-0 right-0 z-10 flex items-center pr-1.5">
              {append}
            </div>
          )}
        </div>

        {hasError && (
          <p
            id={`${field.name}-error`}
            role="alert"
            className="animate-in pt-0.5 text-[11px] font-medium leading-tight text-destructive fade-in-50 slide-in-from-top-1"
          >
            {firstError}
          </p>
        )}
      </div>
    </div>
  );
};

export default AppField;
