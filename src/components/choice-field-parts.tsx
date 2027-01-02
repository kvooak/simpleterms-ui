import * as React from 'react';
import { Label } from './label';
import { cn } from '../lib/utils';

/* What CheckboxField and RadioField share. Not exported from the kit's index. */

type ChoiceFieldVariant = 'row' | 'card';

interface ChoiceFieldShellProps {
  slot: string;
  label: React.ReactNode;
  /** Second line under the label. */
  description?: React.ReactNode;
  variant: ChoiceFieldVariant;
  className?: string;
  /** The control, before the text. */
  children: React.ReactNode;
}

/** The clickable `<label>` around a control and its text. */
function ChoiceFieldShell({ slot, label, description, variant, className, children }: ChoiceFieldShellProps) {
  const isCard = variant === 'card';
  const hasDescription = description !== undefined;

  return (
    <Label
      data-slot={slot}
      className={cn(
        'cursor-pointer gap-2.5 rounded-control font-normal transition-colors',
        'has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50',
        isCard
          ? cn(
              'min-h-11 items-start border border-border bg-muted/20 p-3',
              'hover:bg-muted/40 hover:border-foreground/25 dark:hover:bg-accent',
              'has-[:focus-visible]:border-foreground/25 has-[:focus-visible]:bg-muted/40',
              'dark:has-[:focus-visible]:bg-accent',
              'has-[[data-state=checked]]:border-primary/70 has-[[data-state=checked]]:bg-primary/5',
              'next:has-[[data-state=checked]]:bg-primary-soft'
            )
          : cn(
              'min-h-9 items-center -mx-2 px-2 py-1.5',
              hasDescription && 'items-start',
              'hover:bg-muted/50 has-[:focus-visible]:bg-muted/50',
              'dark:hover:bg-accent dark:has-[:focus-visible]:bg-accent'
            ),
        className
      )}
    >
      {children}
      {hasDescription ? (
        <span className="min-w-0 space-y-0.5">
          <span className="block text-sm font-medium leading-snug">{label}</span>
          <span className="block text-sm font-normal leading-snug text-muted-foreground">{description}</span>
        </span>
      ) : (
        <span className="min-w-0 text-sm font-normal leading-snug">{label}</span>
      )}
    </Label>
  );
}

export { ChoiceFieldShell };
export type { ChoiceFieldVariant };
