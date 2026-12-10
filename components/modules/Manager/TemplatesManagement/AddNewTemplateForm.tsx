"use client";

import { AddNewTemplateAction } from "@/app/(dashboard)/manager/dashboard/add-template/_action";
import AppField from "@/components/shared/form/AppField";
import AppSubmitButton from "@/components/shared/form/AppSubmitButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const TEMPLATE_TYPES = [
  // Social Media
  "LINKEDIN_POST", "X_POST", "TWITTER_THREAD", "FACEBOOK_POST", "INSTAGRAM_CAPTION", "TIKTOK_CAPTION", "YOUTUBE_DESCRIPTION", "REDDIT_POST", "PINTEREST_DESCRIPTION",
  // Blogging
  "BLOG_DRAFT", "BLOG_OUTLINE", "BLOG_INTRODUCTION", "BLOG_CONCLUSION", "ARTICLE", "NEWSLETTER", "GUEST_POST",
  // SEO
  "SEO_ARTICLE", "META_TITLE", "META_DESCRIPTION", "FAQ", "KEYWORD_CLUSTER", "SEO_BRIEF",
  // Marketing
  "LANDING_PAGE", "AD_COPY", "SALES_COPY", "MARKETING_COPY", "PROMOTIONAL_CONTENT", "CALL_TO_ACTION", "BRAND_STORY",
  // Sales
  "SALES_EMAIL", "COLD_EMAIL", "FOLLOW_UP_EMAIL", "SALES_SCRIPT", "PRODUCT_PITCH",
  // Email
  "EMAIL", "EMAIL_SEQUENCE", "EMAIL_SUBJECT", "WELCOME_EMAIL", "ANNOUNCEMENT_EMAIL",
  // Business
  "BUSINESS_PROPOSAL", "BUSINESS_PLAN", "CASE_STUDY", "EXECUTIVE_SUMMARY", "MEETING_SUMMARY", "REPORT", "PRESS_RELEASE",
  // Documentation
  "DOCUMENTATION", "API_DOCUMENTATION", "README", "CHANGELOG", "RELEASE_NOTES", "USER_GUIDE",
  // Development
  "CODE_EXPLANATION", "CODE_REVIEW", "CODE_GENERATION", "DEBUGGING", "COMMIT_MESSAGE", "PULL_REQUEST_DESCRIPTION", "BUG_REPORT", "TECHNICAL_SPECIFICATION",
  // Education
  "STUDY_NOTES", "LESSON_PLAN", "QUIZ", "FLASHCARDS", "EXPLANATION", "TUTORIAL",
  // Creative
  "STORY", "SHORT_STORY", "POEM", "SCRIPT", "CHARACTER_DESCRIPTION", "BOOK_OUTLINE",
  // Productivity
  "SUMMARY", "ACTION_ITEMS", "CHECKLIST", "TODO_LIST", "BRAINSTORM", "IDEA_GENERATION",
  // E-commerce
  "PRODUCT_DESCRIPTION", "AMAZON_LISTING", "SHOPIFY_DESCRIPTION", "CATEGORY_DESCRIPTION",
  // Customer Support
  "SUPPORT_REPLY", "KNOWLEDGE_BASE", "HELP_CENTER_ARTICLE", "CHAT_RESPONSE",
  // Research
  "RESEARCH_SUMMARY", "LITERATURE_REVIEW", "WHITEPAPER",
] as const;

export default function AddNewTemplateForm() {
  const router = useRouter();

  const { mutateAsync, isPending } = useMutation({
    mutationFn: AddNewTemplateAction,
  });

  const form = useForm({
    defaultValues: {
      key: "",
      title: "",
      description: "",
      type: "",
      category: "",
      promptHint: "",
      isActive: true,
    },
    onSubmit: async ({ value }) => {
      try {
        const res = await mutateAsync({
          ...value,
          promptHint: value.promptHint.trim() || undefined,
        });

        if (!res.success) {
          toast.error(res.message || "Failed to create blueprint template.");
          return;
        }

        toast.success("New structural template onboarded successfully");
        router.push("/manager/dashboard/manage-templates");
        router.refresh();
      } catch {
        toast.error("An unexpected execution block error occurred.");
      }
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold tracking-tight">
          Create blueprint variant
        </CardTitle>
        <CardDescription className="text-xs">
          Onboard new template prompt generation rules into client-side orchestration arrays.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className="space-y-5"
        >
          <form.Field name="key">
            {(field) => (
              <AppField field={field} label="Key" placeholder="e.g., dev-git-commit-optimizer" />
            )}
          </form.Field>

          <form.Field name="title">
            {(field) => (
              <AppField field={field} label="Title" placeholder="e.g., Conventional Git Commit Builder" />
            )}
          </form.Field>

          <form.Field name="description">
            {(field) => (
              <AppField
                field={field}
                label="Description"
                placeholder="Describe what core parsing problem this template blueprint solves…"
              />
            )}
          </form.Field>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <form.Field name="category">
              {(field) => (
                <AppField field={field} label="Category" placeholder="e.g., Development, SEO, Marketing" />
              )}
            </form.Field>

            <form.Field name="type">
              {(field) => (
                <div className="space-y-1.5">
                  <Label htmlFor={field.name} className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    Template type
                  </Label>
                  <select
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onChange={(e) => field.setValue(e.target.value)}
                    className="flex h-10 w-full rounded-xl border border-input/80 bg-background/40 px-3 py-2 text-[13px] ring-offset-background transition-colors focus-visible:border-primary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <option value="" disabled>
                      Select active type target…
                    </option>
                    {TEMPLATE_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type.replace(/_/g, " ")}
                      </option>
                    ))}
                  </select>
                  {field.state.meta.errors && field.state.meta.errors.length > 0 && (
                    <p className="text-[11px] font-medium text-destructive">
                      {field.state.meta.errors.join(", ")}
                    </p>
                  )}
                </div>
              )}
            </form.Field>
          </div>

          <form.Field name="promptHint">
            {(field) => (
              <AppField
                field={field}
                label="Prompt hint"
                placeholder="Provide helper placeholders or guidelines to assist the prompt engine…"
              />
            )}
          </form.Field>

          <form.Field name="isActive">
            {(field) => (
              <div className="flex items-center space-x-3 rounded-xl border border-border/60 bg-muted/20 p-4">
                <Switch
                  id="isActive"
                  checked={field.state.value}
                  onCheckedChange={(checked) => field.setValue(checked)}
                />
                <div className="space-y-0.5">
                  <Label htmlFor="isActive" className="cursor-pointer text-sm font-medium">
                    Immediate operational indexing
                  </Label>
                  <p className="text-xs text-muted-foreground">
                    Determines if this layout profile is queryable across template
                    indexing tables on save.
                  </p>
                </div>
              </div>
            )}
          </form.Field>

          <div className="flex items-center justify-end gap-3 border-t border-border/50 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
              disabled={isPending}
            >
              Cancel
            </Button>

            <form.Subscribe selector={(s) => [s.canSubmit, s.isSubmitting] as const}>
              {([canSubmit, isSubmitting]) => (
                <AppSubmitButton
                  isPending={isSubmitting || isPending}
                  disabled={!canSubmit}
                  className="h-9 w-auto px-4"
                >
                  Onboard template
                </AppSubmitButton>
              )}
            </form.Subscribe>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
