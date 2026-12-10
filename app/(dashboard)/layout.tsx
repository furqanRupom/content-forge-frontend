import DashboardNavbar from "@/components/modules/Dashboard/DashboardNavbar";
import DashboardSidebar from "@/components/modules/Dashboard/DashboardSidebar";
import React from "react";

const RootDashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="relative flex h-dvh min-h-screen overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_40rem_at_110%_-10%,color-mix(in_oklch,var(--primary)_7%,transparent),transparent_60%)]" />
      <DashboardSidebar />

      <div className="relative flex min-w-0 flex-1 flex-col overflow-hidden">
        <DashboardNavbar />
        <main
          data-lenis-prevent
          className="relative min-h-0 flex-1 overflow-x-hidden overflow-y-auto scroll-smooth p-4 md:p-6 lg:p-8"
        >
          <div className="mx-auto min-w-0 w-full max-w-[1600px]">{children}</div>
        </main>
      </div>
    </div>
  );
};

export default RootDashboardLayout;
