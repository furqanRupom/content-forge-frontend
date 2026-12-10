import { getGeneration } from "@/services/generation.service";
import { Metadata } from "next";
import Link from "next/link";
import {
  Wand2,
  Calendar,
  Cpu,
  Clock,
  AlertTriangle,
  ChevronLeft,
  FileText,
  CheckCircle2,
  XCircle,
  RefreshCw,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Generation Details",
  description: "Deep dive execution metrics and outputs generated via ContentForge AI pipeline models.",
};

interface IGenerationDetailsProps {
  params: Promise<{ id: string }>;
}

const GenerationDetailsPage = async ({ params }: IGenerationDetailsProps) => {
  const { id } = await params;
  const response = await getGeneration(id);

  if (!response || !response.success || !response.data) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4">
        <div className="flex size-14 items-center justify-center rounded-2xl border border-destructive/20 bg-destructive/10">
          <AlertTriangle className="size-6 text-destructive" />
        </div>
        <h2 className="text-base font-semibold text-foreground">Failed to load generation payload</h2>
        <p className="max-w-sm text-center font-mono text-xs text-muted-foreground">
          The requested execution identifier could not be retrieved from the persistence cluster.
        </p>
        <Button variant="outline" size="sm" asChild className="rounded-full font-mono text-xs">
          <Link href="/dashboard/generate">
            <ChevronLeft className="mr-1 size-3.5" /> Return to studio
          </Link>
        </Button>
      </div>
    );
  }

  const job = response.data;
  const isFailed = job.status === "FAILED";
  const outputText = job.generatedContent?.outputText || "";

  const executionDate = new Date(job.createdAt).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const statusClass =
    job.status === "COMPLETED"
      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
      : job.status === "PROCESSING" || job.status === "QUEUED"
        ? "border-blue-500/20 bg-blue-500/10 text-blue-500"
        : "border-destructive/20 bg-destructive/10 text-destructive";

  return (
    <main className="animate-page-in space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-border/50 pb-4 sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
            <Link href="/dashboard/generate" className="transition-colors hover:text-primary">
              Studio
            </Link>
            <span>/</span>
            <span className="max-w-[200px] truncate text-foreground">ID: {job.id.slice(0, 8)}…</span>
          </div>
          <h1 className="flex items-center gap-2 text-xl font-semibold tracking-[-0.03em] text-foreground">
            <Wand2 className="size-4 text-primary" />
            {job.template?.title || "Custom generated layout"}
          </h1>
        </div>

        <Button
          variant="outline"
          size="sm"
          asChild
          className="shrink-0 self-start rounded-full font-mono text-xs sm:self-center"
        >
          <Link href="/dashboard/generate">
            <ChevronLeft className="mr-1 size-3.5" /> Back to workspace
          </Link>
        </Button>
      </div>

      {isFailed && (
        <div className="flex items-start gap-3 rounded-2xl border border-destructive/20 bg-destructive/10 p-4">
          <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
          <div className="space-y-1">
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-destructive">
              Pipeline execution failure
            </p>
            <p className="font-mono text-xs leading-relaxed text-foreground/90">
              {job.errorMessage || "An unexpected error occurred during model serialization."}
            </p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Output */}
        <div className="space-y-6 lg:col-span-2">
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-card/50 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-border/60 bg-muted/25 px-4 py-3">
              <span className="flex items-center gap-1.5 text-xs font-semibold text-foreground">
                <FileText className="size-3.5 text-muted-foreground" />
                Output payload stream
              </span>

              {isFailed && outputText && (
                <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] text-amber-600">
                  Partial yield preserved
                </span>
              )}
            </div>

            <div className="p-5">
              {outputText ? (
                <article className="prose prose-sm max-w-none dark:prose-invert">
                  <pre className="whitespace-pre-wrap border-none bg-transparent p-0 font-sans text-xs leading-relaxed text-foreground">
                    {outputText}
                  </pre>
                </article>
              ) : (
                <div className="space-y-2 py-12 text-center">
                  <AlertTriangle className="mx-auto size-6 text-muted-foreground opacity-40" />
                  <p className="font-mono text-xs text-muted-foreground">
                    No structural content yield parsed for this run.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Prompt */}
          <div className="space-y-3 rounded-2xl border border-border/60 bg-card/50 p-5 backdrop-blur-xl">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Original prompt arguments
            </h3>
            <div className="whitespace-pre-wrap rounded-xl border border-border/60 bg-muted/30 p-3 font-mono text-xs leading-relaxed text-foreground">
              {job.inputPrompt}
            </div>
          </div>
        </div>

        {/* Telemetry */}
        <div className="space-y-6">
          <div className="space-y-4 rounded-2xl border border-border/60 bg-card/50 p-5 backdrop-blur-xl">
            <h3 className="border-b border-border/50 pb-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Runtime attributes
            </h3>

            <div className="space-y-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Job status</span>
                <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${statusClass}`}>
                  {job.status === "COMPLETED" && <CheckCircle2 className="size-2.5" />}
                  {job.status === "PROCESSING" && <RefreshCw className="size-2.5 animate-spin" />}
                  {job.status === "FAILED" && <XCircle className="size-2.5" />}
                  {job.status}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-border/40 pt-2.5">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Cpu className="size-3" /> Compute core
                </span>
                <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                  {job.model}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-border/40 pt-2.5">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="size-3" /> Token weight
                </span>
                <span className="font-mono font-semibold text-foreground">
                  {job.tokensUsed ? job.tokensUsed.toLocaleString() : "0"} units
                </span>
              </div>

              {job.generatedContent?.wordCount && (
                <div className="flex items-center justify-between border-t border-border/40 pt-2.5">
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <FileText className="size-3" /> Volume
                  </span>
                  <span className="font-mono text-foreground">{job.generatedContent.wordCount} words</span>
                </div>
              )}

              {job.inputPayload?.tone && (
                <div className="flex items-center justify-between border-t border-border/40 pt-2.5">
                  <span className="text-muted-foreground">Assigned tone</span>
                  <span className="rounded-md border border-border/60 bg-secondary px-2 py-0.5 font-mono text-[10px] text-secondary-foreground">
                    {job.inputPayload.tone}
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-1 border-t border-border/40 pt-2.5">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="size-3" /> Timestamp
                </span>
                <span className="pl-4 font-mono text-[11px] text-foreground/80">{executionDate}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default GenerationDetailsPage;
