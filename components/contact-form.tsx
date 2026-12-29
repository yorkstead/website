"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, LoaderCircle, Send } from "lucide-react";
import { submitContact, type ContactState } from "@/app/actions/contact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const initialContactState: ContactState = { status: "idle", message: "" };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button className="group h-11 w-full sm:w-auto" disabled={pending}>
      {pending ? <LoaderCircle className="animate-spin" /> : <Send className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
      {pending ? "Sending…" : "Send"}
    </Button>
  );
}

export function ContactForm() {
  const [state, action] = useActionState(submitContact, initialContactState);

  return (
    <form data-count-start action={action} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" autoComplete="name" placeholder="Your name" aria-invalid={Boolean(state.errors?.name)} required />
          {state.errors?.name && <p className="text-xs text-red-400">{state.errors.name}</p>}
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" placeholder="you@company.com" aria-invalid={Boolean(state.errors?.email)} required />
          {state.errors?.email && <p className="text-xs text-red-400">{state.errors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="company">
            Company <span className="text-muted-foreground">(optional)</span>
          </Label>
          <Input id="company" name="company" autoComplete="organization" placeholder="Company name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="product">
            Which system are you looking at? <span className="text-muted-foreground">(optional)</span>
          </Label>
          <select
            id="product"
            name="product"
            defaultValue=""
            className="flex h-11 w-full rounded-lg border border-border bg-background/70 px-3 py-2 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15"
          >
            <option value="">Select a system</option>
            <option value="Estate Closeout">Estate Closeout</option>
            <option value="TicketWrap">TicketWrap</option>
            <option value="Yard Pass">Yard Pass</option>
            <option value="Rework Flow">Rework Flow</option>
            <option value="Custom build (different industry)">Custom build (different industry)</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message">What still runs on paper?</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="What's the job, who does it, and where does it break down?"
          aria-invalid={Boolean(state.errors?.message)}
          required
        />
        {state.errors?.message && <p className="text-xs text-red-400">{state.errors.message}</p>}
      </div>

      <div className="sr-only" aria-hidden="true">
        <Label htmlFor="website">Website</Label>
        <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.message && (
        <div
          role="status"
          className={cn(
            "flex items-start gap-2 rounded-lg border px-3 py-2.5 text-xs leading-5",
            state.status === "success"
              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
              : "border-red-500/20 bg-red-500/10 text-red-400",
          )}
        >
          {state.status === "success" && <CheckCircle2 className="mt-0.5 size-4 shrink-0" />}
          {state.message}
        </div>
      )}

      <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-5 text-muted-foreground">
          Goes straight to Brandon. No mailing list.
        </p>
        <SubmitButton />
      </div>
    </form>
  );
}
