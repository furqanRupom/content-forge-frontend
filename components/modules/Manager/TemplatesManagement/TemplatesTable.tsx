"use client"

import DataTable from "@/components/shared/table/DataTable"

import { getAllTemplates } from "@/services/template.service"
import { PaginationMeta } from "@/types/api.types"
import { ITemplate } from "@/types/template.types"
import { useQuery } from "@tanstack/react-query"
import { useSearchParams } from "next/navigation"
import { templateTableColumns } from "./TemplateTableColumns"
import EditTemplatesModal from "./EditTemplatesModal"
import DeleteTemplateDialog from "./DeleteTemplateDialog"
import ViewTemplatesDialog from "./ViewTemplatesDialog"
import { useRowActionModalState } from "@/hooks/useRowActionModalState"
import { useServerManagedDataTable } from "@/hooks/useServerManagedDataTable"
import { useServerManagedDataTableSearch } from "@/hooks/useServerManagedDataTableSearch"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const DEFAULT_PAGE = 1
const DEFAULT_LIMIT = 10

const TemplatesTable = ({ initialQueryString }: { initialQueryString: string }) => {
    const searchParams = useSearchParams()

    const {
        viewingItem,
        editingItem,
        deletingItem,
        isViewDialogOpen,
        isEditModalOpen,
        isDeleteDialogOpen,
        onViewOpenChange,
        onEditOpenChange,
        onDeleteOpenChange,
        tableActions,
    } = useRowActionModalState<ITemplate>()

    const {
        queryStringFromUrl,
        optimisticSortingState,
        optimisticPaginationState,
        isRouteRefreshPending,
        updateParams,
        handleSortingChange,
        handlePaginationChange,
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
        queryKey: ["templates", queryString],
        queryFn: () => getAllTemplates(queryString),
    })

    const templates = data?.success ? data?.data : []
    const meta: PaginationMeta | undefined = data?.success ? data?.meta : undefined

    return (
        <>
            <div className="animate-page-in space-y-5">
                {/* Page header */}
                <div className="flex flex-col justify-between gap-4 border-b border-border/50 pb-4 sm:flex-row sm:items-end">
                    <div className="space-y-1.5">
                        <span className="eyebrow">
                            <Plus className="size-3" />
                            Template library
                        </span>
                        <h1 className="text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
                            Manage <span className="font-serif italic text-primary">templates</span>
                        </h1>
                        <p className="text-[13px] text-muted-foreground">
                            Create, update, and organize AI generation templates across the platform.
                        </p>
                    </div>

                    <Link href="/manager/dashboard/add-template" className="shrink-0">
                        <Button size="sm" className="h-9 gap-1.5 px-3.5 text-xs font-semibold">
                            <Plus className="size-3.5" />
                            Add template
                        </Button>
                    </Link>
                </div>
            <DataTable
                data={templates}
                columns={templateTableColumns}
                isLoading={isLoading || isFetching || isRouteRefreshPending}
                emptyMessage="No templates found."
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
                    placeholder: "Search templates by title, key or category...",
                    debounceMs: 700,
                    onDebouncedChange: handleDebouncedSearchChange,
                }}
                meta={meta}
                actions={tableActions}
            />
            </div>

            <EditTemplatesModal
                open={isEditModalOpen}
                onOpenChange={onEditOpenChange}
                template={editingItem}
            />

            <DeleteTemplateDialog
                open={isDeleteDialogOpen}
                onOpenChange={onDeleteOpenChange}
                template={deletingItem}
            />

            <ViewTemplatesDialog
                open={isViewDialogOpen}
                onOpenChange={onViewOpenChange}
                templateId={viewingItem?.id ?? null}
            />
        </>
    )
}

export default TemplatesTable