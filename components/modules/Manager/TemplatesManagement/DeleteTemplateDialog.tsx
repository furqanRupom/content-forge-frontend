"use client"

import { DeleteTemplateAction } from "@/app/(dashboard)/manager/dashboard/manage-templates/_action"
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { ITemplate } from "@/types/template.types"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { AlertTriangle } from "lucide-react"
import { toast } from "sonner"

interface Props {
    open: boolean
    onOpenChange: (open: boolean) => void
    template: ITemplate | null
}

const getTemplateLabel = (template: ITemplate | null) => {
    if (!template) return "this template"
    return `"${template.title}" (${template.key})`
}

export default function DeleteTemplateDialog({
    open,
    onOpenChange,
    template,
}: Props) {
    const queryClient = useQueryClient()
    const router = useRouter()

    const { mutateAsync, isPending } = useMutation({
        mutationFn: deleteTemplateAction,
    })

    async function deleteTemplateAction(id: string) {
        const res = await DeleteTemplateAction(id)
        if (!res.success) {
            throw new Error(res.message || "Failed execution query path")
        }
        return res
    }

    const handleDelete = async () => {
        if (!template) {
            toast.error("Template profile context payload not mapped")
            return
        }

        try {
            await mutateAsync(template.id)

            toast.success("Template schema variant purged from records")
            onOpenChange(false)

            await queryClient.invalidateQueries({ queryKey: ["templates"] })
            router.refresh()
        } catch (err) {
            toast.error(err instanceof Error ? err.message : "Something went wrong during deletion execution steps")
        }
    }

    return (
        <AlertDialog open={open} onOpenChange={onOpenChange}>
            <AlertDialogContent className="max-w-lg">
                <AlertDialogHeader>
                    <div className="mb-2 flex size-10 items-center justify-center rounded-xl border border-destructive/20 bg-destructive/10 text-destructive">
                        <AlertTriangle className="size-5" />
                    </div>
                    <AlertDialogTitle className="text-base font-semibold tracking-tight">
                        Purge engine template configuration mapping?
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-xs leading-relaxed">
                        Are you sure you want to permanently delete{" "}
                        <span className="font-semibold text-foreground">{getTemplateLabel(template)}</span>?
                        Any current background processes relying on this unique context pattern
                        might fall back to error metrics.
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogFooter>
                    <AlertDialogCancel disabled={isPending}>
                        Abort step
                    </AlertDialogCancel>

                    <AlertDialogAction
                        variant="destructive"
                        disabled={isPending}
                        onClick={(e) => {
                            e.preventDefault()
                            void handleDelete()
                        }}
                    >
                        {isPending ? "Purging record…" : "Confirm purge"}
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
