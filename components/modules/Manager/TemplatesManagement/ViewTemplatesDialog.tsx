"use client"

import { ViewTemplateAction } from "@/app/(dashboard)/manager/dashboard/manage-templates/_action"
import { Badge } from "@/components/ui/badge"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useQuery } from "@tanstack/react-query"
import { format } from "date-fns"
import {
    Activity,
    Calendar,
    Fingerprint,
    KeyRound,
    Layers,
    Sparkles,
    Tag,
} from "lucide-react"

interface Props {
    open: boolean
    onOpenChange: (open: boolean) => void
    templateId: string | null
}

const formatDateTime = (value?: string) => {
    if (!value) return "N/A"
    const d = new Date(value)
    if (isNaN(d.getTime())) return "N/A"
    return format(d, "MMM dd, yyyy hh:mm a")
}

function Section({
    icon: Icon,
    title,
    children,
}: {
    icon: React.ElementType
    title: string
    children: React.ReactNode
}) {
    return (
        <div className="rounded-xl border border-border/60 bg-muted/15 p-4">
            <h3 className="mb-3 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                <Icon className="size-3.5 text-primary" />
                {title}
            </h3>
            <div className="space-y-1.5 text-xs text-foreground">{children}</div>
        </div>
    )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
            <span className="shrink-0 text-[11px] text-muted-foreground">{label}</span>
            <span className="min-w-0 break-words text-right">{children}</span>
        </div>
    )
}

export default function ViewTemplatesDialog({
    open,
    onOpenChange,
    templateId,
}: Props) {
    const { data, isLoading, isError } = useQuery({
        queryKey: ["template-details", templateId],
        queryFn: () => ViewTemplateAction(templateId!),
        enabled: open && !!templateId,
    })

    const template = data?.success ? data.data : null

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-h-[90vh] w-full max-w-3xl overflow-hidden p-0">
                <DialogHeader className="border-b border-border/60 px-6 py-5">
                    <div className="flex items-start gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                            <Layers className="size-4" />
                        </span>
                        <div className="space-y-1">
                            <DialogTitle className="text-base font-semibold tracking-tight">
                                Template information
                            </DialogTitle>
                            <DialogDescription className="text-xs">
                                Detailed configuration matrix overview.
                            </DialogDescription>
                        </div>
                    </div>
                </DialogHeader>

                <ScrollArea className="max-h-[calc(90vh-5rem)]">
                    <div className="space-y-3 px-6 py-5">
                        {isLoading && (
                            <div className="flex items-center justify-center gap-2 py-16 text-xs text-muted-foreground">
                                <span className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                                Loading dataset configuration…
                            </div>
                        )}

                        {isError && (
                            <p className="rounded-xl border border-destructive/20 bg-destructive/10 p-3 text-xs text-destructive">
                                Failed to fetch template configurations.
                            </p>
                        )}

                        {template && (
                            <>
                                <Section icon={Fingerprint} title="Identity">
                                    <Field label="System ID">
                                        <span className="font-mono text-[11px] text-muted-foreground">
                                            {template.id}
                                        </span>
                                    </Field>
                                    <Field label="Unique key">
                                        <span className="rounded-md border border-primary/15 bg-primary/10 px-1.5 py-0.5 font-mono text-[11px] text-primary">
                                            {template.key}
                                        </span>
                                    </Field>
                                    <Field label="Title">
                                        <span className="font-medium">{template.title}</span>
                                    </Field>
                                    <Field label="Description">
                                        <span className="text-muted-foreground">{template.description}</span>
                                    </Field>
                                </Section>

                                <Section icon={Tag} title="Classification">
                                    <Field label="Category">{template.category}</Field>
                                    <Field label="Engine enum context">
                                        <Badge variant="outline" className="rounded-full font-mono text-[10px]">
                                            {template.type}
                                        </Badge>
                                    </Field>
                                    <Field label="Status">
                                        <Badge
                                            variant={template.isActive ? "default" : "destructive"}
                                            className="rounded-full text-[10px]"
                                        >
                                            {template.isActive ? "Active" : "Disabled"}
                                        </Badge>
                                    </Field>
                                </Section>

                                <Section icon={Sparkles} title="Prompt blueprint hint">
                                    <div className="whitespace-pre-wrap rounded-lg border border-border/60 bg-background/50 p-3 font-mono text-[11px] leading-relaxed">
                                        {template.promptHint || "No standard context parameters defined."}
                                    </div>
                                </Section>

                                <Section icon={Activity} title="Execution statistics">
                                    <Field label="Total compiled executions">
                                        <span className="font-mono">{template._count?.generationJobs ?? 0}</span>
                                    </Field>
                                    <Field label="System onboarding">
                                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                                            <Calendar className="size-3" />
                                            {formatDateTime(template.createdAt)}
                                        </span>
                                    </Field>
                                    <Field label="Last layout mutation">
                                        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                                            <KeyRound className="size-3" />
                                            {formatDateTime(template.updatedAt)}
                                        </span>
                                    </Field>
                                </Section>
                            </>
                        )}
                    </div>
                </ScrollArea>
            </DialogContent>
        </Dialog>
    )
}
