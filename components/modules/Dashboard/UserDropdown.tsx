"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { userLogout } from "@/services/auth.service";
import { UserInfo } from "@/types/user.types";
import { useQueryClient } from "@tanstack/react-query";

import { ShieldCheck, LogOut, User } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTransition } from "react";

interface UserDropdownProps {
  userInfo: UserInfo & { image?: string };
}

const UserDropdown = ({ userInfo }: UserDropdownProps) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [isPending, startTransition] = useTransition();

  const nameFallbackChar = userInfo?.name
    ? userInfo.name.trim().charAt(0).toUpperCase()
    : "U";

  const handleLogout = () => {
    startTransition(async () => {
      try {
        await userLogout();
        queryClient.clear();
        router.push("/login");
      } catch (error) {
        console.error("Logout runtime error:", error);
      }
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className="size-9 shrink-0 cursor-pointer overflow-hidden rounded-full border-border/60 bg-muted/20 p-0 hover:border-primary/30 hover:bg-accent"
          aria-label="Open user menu"
        >
          <Avatar className="size-full rounded-full">
            {userInfo?.image ? (
              <AvatarImage
                src={userInfo.image}
                alt={userInfo?.name || "User avatar"}
                className="object-cover"
              />
            ) : null}
            <AvatarFallback className="flex size-full items-center justify-center rounded-full bg-primary/12 text-xs font-bold text-primary">
              {nameFallbackChar}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="mt-1 w-60 rounded-xl p-1.5"
      >
        <DropdownMenuLabel className="px-2 py-2 font-normal">
          <div className="flex items-center gap-3">
            <Avatar className="size-9 rounded-full">
              {userInfo?.image ? (
                <AvatarImage src={userInfo.image} alt={userInfo?.name || "User avatar"} />
              ) : null}
              <AvatarFallback className="bg-primary/12 text-xs font-bold text-primary">
                {nameFallbackChar}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold leading-none text-foreground">
                {userInfo?.name}
              </p>
              <p className="mt-1 truncate text-[10px] leading-none text-muted-foreground">
                {userInfo?.email}
              </p>
              <p className="mt-1 text-[9px] font-semibold capitalize leading-none tracking-wider text-primary">
                {userInfo?.role
                  ? userInfo.role.toLowerCase().replace("_", " ")
                  : "Access Role"}
              </p>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="my-1" />

        <DropdownMenuItem asChild>
          <Link
            href="/profile"
            className="flex cursor-pointer items-center gap-2 py-2 text-xs font-medium text-muted-foreground focus:text-foreground"
          >
            <User className="size-3.5" />
            <span>My profile</span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuItem asChild>
          <Link
            href="/change-password"
            className="flex cursor-pointer items-center gap-2 py-2 text-xs font-medium text-muted-foreground focus:text-foreground"
          >
            <ShieldCheck className="size-3.5" />
            <span>Change password</span>
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator className="my-1" />

        <DropdownMenuItem
          disabled={isPending}
          onClick={handleLogout}
          className="flex cursor-pointer items-center gap-2 py-2 text-xs font-medium disabled:opacity-50"
          variant="destructive"
        >
          <LogOut className="size-3.5" />
          <span>{isPending ? "Logging out…" : "Log out"}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserDropdown;
