"use client";

import { useEffect, useRef, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import Link from "next/link";
import {
  ArrowUp,
  Check,
  Copy,
  History,
  RefreshCw,
  Wand2,
  FileText,
  Cpu,
  Clock,
  Loader2,
  ChevronDown,
  Sparkles,
  Download,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

import { CreateGenerationAction, GetGenerationAction } from "@/app/(dashboard)/dashboard/generate/_action";
import { getAllTemplates } from "@/services/template.service";
import { IGenerationSuccessPayload } from "@/types/generation.types";
import { ICreateGenerationPayload } from "@/zod/generation.validation";
import { ITemplate } from "@/types/template.types";
import MarkdownContent from "@/components/shared/MarkdownContent";

// ─── Constants ────────────────────────────────────────────────────────────────
const TONES = ["Professional", "Casual", "Formal", "Friendly", "Persuasive", "Playful", "Urgent", "Creative"];

const MODELS = [
  { value: "gemini-2.5-flash", label: "Gemini 2.5 Flash - Fast & Cheap" },
  { value: "gemini-3.5-flash", label: "Gemini 3.5 Flash - fast" },
  { value: "gemini-3.5-flash-lite", label: "Flash-Lite" },
];

type MsgRole = "user" | "assistant";

interface ConfigSnapshot {
  templateId: string;
  templateTitle: string;
  tone: string;
  model: string;
  prompt: string;
}

interface ChatMessage {
  id: string;
  role: MsgRole;
  config?: ConfigSnapshot;
  outputJob?: IGenerationSuccessPayload;
  text?: string;
  isTyping?: boolean;
}

// ─── Typing Indicator ──────────────────────────────────────────────────────────
function TypingDots() {
  return (
    <span className="flex items-center gap-1 py-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="size-1.5 animate-bounce rounded-full bg-primary/50"
          style={{ animationDelay: `${i * 0.15}s`, animationDuration: "0.9s" }}
        />
      ))}
    </span>
  );
}

// ─── Code / Text Yield Block Card ─────────────────────────────────────────────
function OutputCard({
  job,
  onRegenerate,
  isRegenerating,
}: {
  job: IGenerationSuccessPayload;
  onRegenerate: () => void;
  isRegenerating: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const text = job.generatedContent?.outputText ?? "";

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${(job.generatedContent?.title ?? "output").replace(/\s+/g, "-").toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mt-3 overflow-hidden rounded-2xl border border-border/70 bg-background/60 shadow-sm backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-muted/30 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex size-6 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Wand2 className="size-3" />
          </span>
          <span className="truncate text-xs font-semibold text-foreground">
            {job.generatedContent?.title ?? job.template?.title ?? "Generated content"}
          </span>
          {job.generatedContent?.tone && (
            <span className="shrink-0 rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
              {job.generatedContent.tone}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={onRegenerate}
            disabled={isRegenerating}
            className="flex h-7 items-center gap-1 rounded-lg border border-border/70 bg-background/40 px-2.5 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground disabled:opacity-40"
          >
            <RefreshCw className={`size-3 ${isRegenerating ? "animate-spin" : ""}`} />
            {isRegenerating ? "Regenerating…" : "Regenerate"}
          </button>
          <button
            onClick={handleDownload}
            title="Download"
            className="flex size-7 items-center justify-center rounded-lg border border-border/70 bg-background/40 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Download className="size-3" />
          </button>
          <button
            onClick={handleCopy}
            className={`flex h-7 items-center gap-1 rounded-lg border px-2.5 text-[11px] font-medium transition-all ${
              copied
                ? "border-primary/30 bg-primary/10 text-primary"
                : "border-border/70 bg-background/40 text-muted-foreground hover:bg-muted hover:text-foreground"
            }`}
          >
            {copied ? <Check className="size-3" /> : <Copy className="size-3" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>

      <div className="max-h-[520px] overflow-y-auto px-4 py-4">
        <MarkdownContent content={text} />
      </div>

      <div className="flex flex-wrap items-center gap-4 border-t border-border/60 bg-muted/15 px-4 py-2.5">
        {(job.generatedContent?.wordCount ?? 0) > 0 && (
          <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <FileText className="size-3" />
            {job.generatedContent!.wordCount} words
          </span>
        )}
        {job.tokensUsed > 0 && (
          <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
            <Cpu className="size-3" />
            {job.tokensUsed.toLocaleString()} tokens
          </span>
        )}
        <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <Clock className="size-3" />
          {job.model}
        </span>
        <Link
          href={`/dashboard/generate/${job.id}`}
          className="ml-auto text-[10px] font-semibold text-primary underline-offset-2 hover:underline"
        >
          View full page →
        </Link>
      </div>
    </div>
  );
}

function ConfigBubble({ config }: { config: ConfigSnapshot }) {
  return (
    <div className="mt-2 w-full space-y-1.5 rounded-xl border border-border/60 bg-background/50 px-3 py-2.5 text-xs">
      <div className="flex items-center gap-2">
        <span className="w-16 shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Template
        </span>
        <span className="rounded-md border border-primary/20 bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary">
          {config.templateTitle}
        </span>
      </div>
      {config.tone && (
        <div className="flex items-center gap-2">
          <span className="w-16 shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
            Tone
          </span>
          <span className="rounded-md border border-border/60 bg-secondary px-2 py-0.5 text-[10px] font-medium text-secondary-foreground">
            {config.tone}
          </span>
        </div>
      )}
      <div className="flex items-center gap-2">
        <span className="w-16 shrink-0 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          Model
        </span>
        <span className="font-mono text-[10px] text-foreground">{config.model}</span>
      </div>
    </div>
  );
}

// ─── Main Hub Content Component ────────────────────────────────────────────────
export default function GenerateContentPage() {
  const queryClient = useQueryClient();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [prompt, setPrompt] = useState("");
  const [templateId, setTemplateId] = useState("");
  const [tone, setTone] = useState("");
  const defaultModel = MODELS[2].value;
  const [model, setModel] = useState(defaultModel);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "greeting",
      role: "assistant",
      text: "Welcome to ContentForge. Choose a target template and describe what you need to start forging content.",
    },
  ]);

  const [regeneratingId, setRegeneratingId] = useState<string | null>(null);

  // ── Fetch active templates ────────────────────────────────────────────────
  const { data: templatesRes, isLoading: templatesLoading } = useQuery({
    queryKey: ["templates", "active"],
    queryFn: async () => {
      const res = await getAllTemplates("isActive=true&limit=100");
      return res;
    },
  });

  const templates: ITemplate[] = templatesRes?.data ?? [];
  const selectedTemplate = templates.find((t) => t.id === templateId);

  const createMutation = useMutation({
    mutationFn: (payload: ICreateGenerationPayload) => CreateGenerationAction(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["generations"] });
    },
  });

  const regenMutation = useMutation({
    mutationFn: async (jobId: string) => {
      const { reGenerate } = await import("@/services/generation.service");
      return reGenerate(jobId);
    },
    onSettled: () => setRegeneratingId(null),
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    const trimmed = prompt.trim();
    if (!trimmed || createMutation.isPending) return;

    if (!templateId) {
      toast.error("Please assign a layout template mapping first");
      return;
    }

    const msgId = crypto.randomUUID();
    const config: ConfigSnapshot = {
      templateId,
      templateTitle: selectedTemplate?.title ?? "Template",
      tone,
      model,
      prompt: trimmed,
    };

    setMessages((prev) => [
      ...prev,
      { id: msgId + "-user", role: "user", config, text: trimmed },
      { id: msgId + "-typing", role: "assistant", isTyping: true },
    ]);
    setPrompt("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";

    const payload: ICreateGenerationPayload = {
      templateId,
      prompt: trimmed,
      model,
      metadata: { tone, language: "en", title: trimmed.slice(0, 60) },
    };

    const result = await createMutation.mutateAsync(payload);

    setMessages((prev) =>
      prev.map((m) =>
        m.id === msgId + "-typing"
          ? result.success
            ? { id: msgId + "-ai", role: "assistant", outputJob: result.data }
            : { id: msgId + "-ai", role: "assistant", text: result.message ?? "Generation streaming pipeline error context encountered." }
          : m,
      ),
    );
  };

  const handleRegenerate = async (msgId: string, jobId: string) => {
    setRegeneratingId(jobId);
    const result = await regenMutation.mutateAsync(jobId);

    if ((result as any)?.data) {
      const updated = await GetGenerationAction(jobId);
      if (updated.success) {
        setMessages((prev) =>
          prev.map((m) => (m.id === msgId ? { ...m, outputJob: updated.data as any } : m)),
        );
      }
    }
  };

  const isGenerating = createMutation.isPending || regenMutation.isPending;

  // ── Global Loading State Boundary Interceptor ─────────────────────────────
  if (templatesLoading) {
    return (
      <div className="flex h-[calc(100vh-57px)] w-full flex-col items-center justify-center gap-4 bg-background">
        <div className="flex size-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10 text-primary">
          <Loader2 className="size-5 animate-spin" />
        </div>
        <p className="animate-pulse font-mono text-xs text-muted-foreground">
          Bootstrapping template schemas and orchestration parameters…
        </p>
      </div>
    );
  }

  return (
    <div className="glass-surface flex h-full min-h-[min(72dvh,760px)] flex-col overflow-hidden rounded-2xl border-border/70">
      {/* Topbar */}
      <div className="relative flex shrink-0 items-center justify-between border-b border-border/60 bg-card/40 px-4 py-3.5 backdrop-blur-xl sm:px-6">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary shadow-[0_0_24px_-12px_color-mix(in_oklch,var(--primary)_80%,transparent)]">
            <Wand2 className="size-4" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold leading-tight text-foreground">
              Content Pipeline Studio
            </p>
            <p className="mt-0.5 truncate font-mono text-[11px] text-muted-foreground">
              {isGenerating
                ? "Streaming generation logs…"
                : templateId
                  ? `${selectedTemplate?.title}${tone ? ` · ${tone}` : ""}`
                  : "Awaiting template structure binding"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <Link
            href="/dashboard/history"
            className="flex size-8 items-center justify-center rounded-lg border border-border/70 bg-background/40 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            title="Historical execution matrix"
          >
            <History className="size-3.5" />
          </Link>
        </div>
      </div>

      {/* Conversational stream */}
      <div className="flex-1 space-y-6 overflow-y-auto bg-[radial-gradient(40rem_22rem_at_50%_-10%,color-mix(in_oklch,var(--primary)_7%,transparent),transparent)] px-4 py-6 sm:px-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                msg.role === "assistant"
                  ? "border border-primary/20 bg-primary/10 text-primary"
                  : "border border-border/70 bg-muted text-muted-foreground"
              }`}
            >
              {msg.role === "assistant" ? <Wand2 className="size-4" /> : "U"}
            </div>

            <div
              className={`flex max-w-[85%] flex-col sm:max-w-[80%] ${
                msg.role === "user" ? "items-end" : "items-start"
              }`}
            >
              <div
                className={`rounded-2xl border px-4 py-3 text-[13px] leading-relaxed shadow-sm ${
                  msg.role === "assistant"
                    ? "border-border/60 bg-card/60 text-foreground backdrop-blur-xl"
                    : "border-primary/15 bg-primary/[0.07] text-foreground"
                }`}
              >
                {msg.isTyping ? (
                  <TypingDots />
                ) : msg.role === "user" ? (
                  <div className="w-full">
                    <p className="whitespace-pre-wrap font-sans">{msg.text}</p>
                    {msg.config && <ConfigBubble config={msg.config} />}
                  </div>
                ) : msg.outputJob ? (
                  <div className="w-full">
                    <p className="mb-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Sparkles className="size-3 animate-pulse text-primary" />
                      Execution payload results:
                    </p>
                    <OutputCard
                      job={msg.outputJob}
                      onRegenerate={() => handleRegenerate(msg.id, msg.outputJob!.id)}
                      isRegenerating={regeneratingId === msg.outputJob.id}
                    />
                  </div>
                ) : (
                  <p className="whitespace-pre-wrap font-sans">{msg.text}</p>
                )}
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Composer */}
      <div className="shrink-0 border-t border-border/60 bg-card/50 px-4 pb-5 pt-4 backdrop-blur-xl sm:px-6">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Configure</span>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className={`h-8 rounded-full border-border/70 text-[11px] font-medium ${
                    templateId
                      ? "border-primary/40 bg-primary/5 text-primary hover:bg-primary/10"
                      : "text-muted-foreground"
                  }`}
                >
                  {selectedTemplate ? selectedTemplate.title : "Select template"}
                  <ChevronDown className="ml-1 size-3 opacity-60" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="max-h-60 overflow-y-auto text-xs">
                {templates.map((t) => (
                  <DropdownMenuItem key={t.id} onClick={() => setTemplateId(t.id)} className="cursor-pointer">
                    {t.title}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className={`h-8 rounded-full border-border/70 text-[11px] font-medium ${
                    tone
                      ? "border-primary/40 bg-primary/5 text-primary hover:bg-primary/10"
                      : "text-muted-foreground"
                  }`}
                >
                  {tone || "Vocal tone"}
                  <ChevronDown className="ml-1 size-3 opacity-60" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="text-xs">
                {TONES.map((t) => (
                  <DropdownMenuItem key={t} onClick={() => setTone(t)} className="cursor-pointer">
                    {t}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 rounded-full border-border/70 text-[11px] font-medium text-muted-foreground"
                >
                  {MODELS.find((m) => m.value === model)?.label}
                  <ChevronDown className="ml-1 size-3 opacity-60" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start" className="text-xs">
                {MODELS.map((m) => (
                  <DropdownMenuItem key={m.value} onClick={() => setModel(m.value)} className="cursor-pointer">
                    {m.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <p className="text-[10px] text-muted-foreground">
            {selectedTemplate ? `Using ${selectedTemplate.title}` : "Pick a template to unlock better outputs"}
          </p>
        </div>

        {/* Textarea */}
        <div className="glass-soft flex items-end gap-2 rounded-2xl p-2">
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={(e) => {
              setPrompt(e.target.value);
              e.target.style.height = "auto";
              e.target.style.height = Math.min(e.target.scrollHeight, 140) + "px";
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            rows={1}
            placeholder="Describe what you need - topic, audience, key details…"
            disabled={isGenerating}
            className="max-h-36 min-h-10 flex-1 resize-none bg-transparent px-3 py-2 font-sans text-[13px] leading-relaxed text-foreground placeholder:text-muted-foreground/60 outline-none disabled:opacity-50"
          />
          <Button
            onClick={handleSend}
            disabled={!prompt.trim() || isGenerating}
            size="icon"
            className="size-10 shrink-0 rounded-full"
          >
            {isGenerating ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <ArrowUp className="size-4" />
            )}
          </Button>
        </div>
        <p className="mt-2 text-center font-mono text-[10px] text-muted-foreground">
          [Enter] execute prompt stream · [Shift+Enter] insert line break
        </p>
      </div>
    </div>
  );
}
