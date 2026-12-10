"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import React from "react";

type AppSubmitButtonProps = {
  isPending: boolean;
  children: React.ReactNode;
  pendingLabel?: string;
  className?: string;
  disabled?: boolean;
};

const AppSubmitButton = ({
  isPending,
  children,
  pendingLabel = "Submitting...",
  className,
  disabled = false,
}: AppSubmitButtonProps) => {
  const isDisabled = disabled || isPending;

  return (
    <Button
      type="submit"
      disabled={isDisabled}
      className={cn(
        "h-10 w-full cursor-pointer select-none gap-2 text-[13px] font-semibold shadow-sm transition-colors disabled:opacity-60",
        className,
      )}
    >
      {isPending ? (
        <>
          <Loader2 className="size-3.5 shrink-0 animate-spin" aria-hidden="true" />
          <span>{pendingLabel || children}</span>
        </>
      ) : (
        children
      )}
    </Button>
  );
};

export default AppSubmitButton;
