"use server";

import { getDefaultDashboardRoute, isValidRedirectForRole, UserRole } from "@/lib/authUtils";
import { httpClient } from "@/lib/axios/httpClient";
import { setTokenInCookies } from "@/lib/tokenUtils";
import { ApiErrorResponse } from "@/types/api.types";
import { ILoginResponse } from "@/types/auth.types,";
import { IRegisterPayload, registerZodSchema } from "@/zod/auth.validation";
import { redirect } from "next/navigation";

export const RegisterAction = async (payload: IRegisterPayload, redirectPath?: string): Promise<ILoginResponse | ApiErrorResponse> => {
    const parsedPayload = registerZodSchema.safeParse(payload);

    if (!parsedPayload.success) {
        const firstError = parsedPayload.error.issues[0].message || "Invalid input";
        return {
            success: false,
            message: firstError,
        }
    }
    try {

        const response = await httpClient.post<ILoginResponse>("/auth/register", parsedPayload.data);

        const { accessToken, refreshToken, token, user } = response.data;
        const { role, emailVerified} = user;
        await setTokenInCookies("accessToken", accessToken);
        await setTokenInCookies("refreshToken", refreshToken);
        await setTokenInCookies("better-auth.session_token", token, 24 * 60 * 60); 

        // if(!emailVerified){
        //     redirect(`/verify-email?email=${payload.email}`);
        // }

        const targetPath = redirectPath && isValidRedirectForRole(redirectPath, role as UserRole) ? redirectPath : getDefaultDashboardRoute(role as UserRole);


        redirect(targetPath);

     

    } catch (error: any) {
        // Next.js redirect() throws internally; rethrow so the navigation can complete.
        if (
            error &&
            typeof error === "object" &&
            "digest" in error &&
            typeof (error as { digest?: unknown }).digest === "string" &&
            (error as { digest: string }).digest.startsWith("NEXT_REDIRECT")
        ) {
            throw error;
        }

        console.log(error, "error");
        return {
            success: false,
            message: error?.message || "Registration failed. Please try again.",
        }
    }
}
