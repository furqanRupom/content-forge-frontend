// @/app/(dashboard)/dashboard/history/DeleteGenerationDialog.tsx
"use client"

import { DeleteGenerationAction } from "@/app/(dashboard)/dashboard/generate/_action"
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
import { IGenerationJobPayload } from "@/types/generation.types"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { AlertTriangle } from "lucide-react"
import { toast } from "sonner"

interface Props {
    open: boolean
    onOpenChange: (open: boolean) => void
    generation: IGenerationJobPayload | null
}

export default function DeleteGenerationDialog({
    open,
    onOpenChange,
    generation,
}: Props) {
    const queryClient = useQueryClient()
    const router = useRouter()

    const { mutateAsync, isPending } = useMutation({
        mutationFn: async (id: string) => {
            const res = await DeleteGenerationAction(id)
            if (!res.success) {
                throw new Error(res.message || "Failed execution query path")
            }
            return res
        },
    })

    const handleDelete = async () => {
        if (!generation) {
            toast.error("Generation payload context is missing")
            return
        }

        try {
            await mutateAsync(generation.id)
            toast.success("Generation record purged from history")
            onOpenChange(false)

            await queryClient.invalidateQueries({ queryKey: ["generations-history"] })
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
                        Purge generation history entry?
                    </AlertDialogTitle>
                    <AlertDialogDescription className="text-xs leading-relaxed">
                        Are you sure you want to delete this generation record? This action
                        cannot be undone and will clear this execution instance&apos;s output
                        from your history log.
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
