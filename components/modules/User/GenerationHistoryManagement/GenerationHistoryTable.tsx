"use client"

import DataTable from "@/components/shared/table/DataTable"
import { PaginationMeta } from "@/types/api.types"
import { IGenerationJobPayload } from "@/types/generation.types"
import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "next/navigation"
import DeleteGenerationDialog from "./DeleteGenerationDialog"
import { useRowActionModalState } from "@/hooks/useRowActionModalState"
import { useServerManagedDataTable } from "@/hooks/useServerManagedDataTable"
import { useServerManagedDataTableSearch } from "@/hooks/useServerManagedDataTableSearch"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Wand2 } from "lucide-react"
import { getAllGenerations } from "@/services/generation.service"
import { generationTableColumns } from "./GenerationHistoryColumns"

const DEFAULT_PAGE = 1
const DEFAULT_LIMIT = 10

const GenerationsHistoryTable = ({ initialQueryString }: { initialQueryString: string }) => {
    const searchParams = useSearchParams()

    // Fully typed hooks capturing the structural configuration state of the row selection matrix
    const {
        deletingItem,
        isDeleteDialogOpen,
        onDeleteOpenChange,
    } = useRowActionModalState<IGenerationJobPayload>({
        enableView:false,
        enableEdit:false,
        enableDelete:false
    })

    const {
        queryStringFromUrl,
        optimisticSortingState,
        optimisticPaginationState,
        isRouteRefreshPending,
        handleSortingChange,
        handlePaginationChange,
        updateParams,
    } = useServerManagedDataTable({
        searchParams,
        defaultPage: DEFAULT_PAGE,
        defaultLimit: DEFAULT_LIMIT,
        
    })

    const queryString = queryStringFromUrl || initialQueryString

    const {
        searchTermFromUrl,
        handleDebouncedSearchChange,
    } = useServerManagedDataTableSearch({
        searchParams,
        updateParams,
    
    })

    const { data, isLoading, isFetching } = useQuery({
        queryKey: ["generations-history", queryString],
        queryFn: () => getAllGenerations(queryString),
    })

    const records = data?.success ? data?.data : []
    const meta: PaginationMeta | undefined = data?.success ? data?.meta : undefined

    return (
        <>
            <div className="animate-page-in space-y-5">
                {/* Page header */}
                <div className="flex flex-col justify-between gap-4 border-b border-border/50 pb-4 sm:flex-row sm:items-end">
                    <div className="space-y-1.5">
                        <span className="eyebrow">
                            <Wand2 className="size-3" />
                            Archive
                        </span>
                        <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
                            Generation <span className="font-serif italic text-primary">history</span>
                        </h1>
                        <p className="text-[13px] text-muted-foreground">
                            Review past AI content generation jobs, export results, and track usage.
                        </p>
                    </div>

                    <Link href="/dashboard/generate" className="shrink-0">
                        <Button size="sm" className="h-9 gap-1.5 px-3.5 text-xs font-semibold">
                            <Wand2 className="size-3.5" />
                            Launch AI studio
                        </Button>
                    </Link>
                </div>

                <DataTable
                    data={records}
                    columns={generationTableColumns}
                    isLoading={isLoading || isFetching || isRouteRefreshPending}
                    emptyMessage="No historical AI generations logged on this footprint profile."
                    sorting={{
                        state: optimisticSortingState,
                        onSortingChange: handleSortingChange,
                    }}
                    pagination={{
                        state: optimisticPaginationState,
                        onPaginationChange: handlePaginationChange,
                    }}
                    search={{
                        initialValue: searchTermFromUrl,
                        placeholder: "Search generations by prompt topic context...",
                        debounceMs: 700,
                        onDebouncedChange: handleDebouncedSearchChange,
                    }}
                    meta={meta}
                    // actions={tableActions}
                />
            </div>

            {/* Mount the dedicated Generation deletion alert dialog layout structure */}
            <DeleteGenerationDialog
                open={isDeleteDialogOpen}
                onOpenChange={onDeleteOpenChange}
                generation={deletingItem}
            />
        </>
    )
}

export default GenerationsHistoryTable