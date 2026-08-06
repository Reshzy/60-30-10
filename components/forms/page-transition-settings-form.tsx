"use client";

import { useTransition } from "react";
import { toast } from "sonner";

import { updatePageTransition } from "@/actions/settings";
import { usePageTransition } from "@/components/providers/page-transition-provider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  PAGE_TRANSITIONS,
  type PageTransitionId,
} from "@/lib/page-transitions";

export function PageTransitionSettingsForm() {
  const { transition, setTransition } = usePageTransition();
  const [pending, startTransition] = useTransition();
  const selected = PAGE_TRANSITIONS.find((t) => t.id === transition);

  function handleChange(value: string | null) {
    if (!value || value === transition) return;

    const next = value as PageTransitionId;
    const rollback = transition;
    setTransition(next);

    startTransition(async () => {
      const result = await updatePageTransition({ transition: next });
      if (!result.success) {
        setTransition(rollback);
        toast.error(result.error);
        return;
      }
      toast.success(`Page transition set to ${selectedName(next)}`);
    });
  }

  return (
    <div className="space-y-2">
      <Select
        value={transition}
        onValueChange={handleChange}
        disabled={pending}
      >
        <SelectTrigger id="page-transition" className="w-full">
          <SelectValue placeholder="Select a transition" />
        </SelectTrigger>
        <SelectContent>
          {PAGE_TRANSITIONS.map((t) => (
            <SelectItem key={t.id} value={t.id}>
              {t.name}
              {t.id === "fade" ? " · Default" : ""}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-sm text-muted-foreground">
        {selected?.description ?? "Choose how pages enter when you navigate."}{" "}
        Applies across the app.
      </p>
    </div>
  );
}

function selectedName(id: PageTransitionId): string {
  return PAGE_TRANSITIONS.find((t) => t.id === id)?.name ?? id;
}
