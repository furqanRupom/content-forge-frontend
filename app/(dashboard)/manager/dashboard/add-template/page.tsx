import Link from "next/link";
import { ArrowLeft, Sparkles, Sliders, ShieldCheck } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import AddNewTemplateForm from "@/components/modules/Manager/TemplatesManagement/AddNewTemplateForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Add Template",
  description: "Manager dashboard page to orchestrate and bootstrap new system generation models.",
};

export default function ManagerDashboardPage() {
  return (
    <main className="animate-page-in mx-auto max-w-7xl space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/manager/dashboard/manage-templates"
          className={buttonVariants({ variant: "ghost", size: "sm" })}
        >
          <ArrowLeft className="mr-2 size-4" />
          Back to templates
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col justify-between gap-2 border-b border-border/50 pb-4 md:flex-row md:items-end">
        <div className="space-y-1.5">
          <span className="eyebrow">
            <Sparkles className="size-3" />
            Provisioning
          </span>
          <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
            Template <span className="font-serif italic text-primary">console</span>
          </h1>
          <p className="text-[13px] text-muted-foreground">
            Configure, tokenize, and wire new layout schemas into the system pipeline.
          </p>
        </div>
      </div>

      {/* Split layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <AddNewTemplateForm />
        </div>

        <div className="space-y-6 lg:sticky lg:top-6">
          <div className="space-y-4 rounded-2xl border border-border/60 bg-card/50 p-5 backdrop-blur-xl">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Sparkles className="size-4 text-primary" />
              Blueprint architecture rules
            </h3>

            <div className="space-y-3 text-xs leading-relaxed text-muted-foreground">
              <div className="flex gap-3">
                <Sliders className="mt-0.5 size-5 shrink-0 text-muted-foreground/70" />
                <p>
                  <strong className="mb-0.5 block font-semibold text-foreground">
                    Unique key constraint
                  </strong>
                  Ensure keys use alphanumeric lowercase naming delimited by hyphens
                  (e.g., <code className="rounded bg-muted px-1 py-0.5 font-mono text-primary">mkt-seo-landing</code>)
                  to prevent runtime parsing conflicts.
                </p>
              </div>

              <div className="flex gap-3">
                <ShieldCheck className="mt-0.5 size-5 shrink-0 text-muted-foreground/70" />
                <p>
                  <strong className="mb-0.5 block font-semibold text-foreground">
                    Prompt engineering hints
                  </strong>
                  The context parameters outlined here appear directly within user
                  injection views to guide structure processing before passing into
                  the LLM context pool.
                </p>
              </div>
            </div>

            <hr className="border-border/50" />

            <div>
              <span className="mb-2 block text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                System capabilities
              </span>
              <div className="flex max-h-[160px] flex-wrap gap-1.5 overflow-y-auto pr-1 text-[11px]">
                {[
                  "Social Copy",
                  "Blogging",
                  "SEO Structs",
                  "Technical Docs",
                  "Ecommerce",
                  "Developer Semantics",
                  "Support Templates",
                ].map((cap) => (
                  <span key={cap} className="rounded-md bg-muted/60 px-2 py-0.5 font-mono text-muted-foreground">
                    {cap}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
