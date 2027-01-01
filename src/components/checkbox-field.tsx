import * as React from 'react';
import { Checkbox } from './checkbox';
import { ChoiceFieldShell } from './choice-field-parts';
import { cn } from '../lib/utils';

type CheckboxFieldVariant = 'row' | 'card';

interface CheckboxFieldProps extends Omit<React.ComponentProps<typeof Checkbox>, 'className'> {
  /** Primary label text; also the checkbox's accessible name. */
  label: React.ReactNode;
  /** Optional secondary line under the label. Reads best with `variant="card"`. */
  description?: React.ReactNode;
  /** 'row' (default) is an inline single line; 'card' is a bordered tile with title + description. */
  variant?: CheckboxFieldVariant;
  /** Class applied to the clickable wrapper (the whole row). */
  className?: string;
  /** Class applied to the checkbox itself. */
  checkboxClassName?: string;
}

/**
 * A checkbox paired with its label as a single accessible, clickable target.
 *
 * The whole row is a `<label>` wrapping the checkbox, so clicking anywhere on it
 * toggles the box (native label-to-control forwarding, no `htmlFor` plumbing) and
 * the label text becomes the checkbox's accessible name. The row carries the
 * pointer cursor, a `transition-colors` hover state, and (for cards) a checked
 * accent so it visibly reads as interactive.
 */
function CheckboxField({
  label,
  description,
  variant = 'row',
  className,
  checkboxClassName,
  ...checkboxProps
}: CheckboxFieldProps) {
  const isCard = variant === 'card';

  return (
    <ChoiceFieldShell
      slot="checkbox-field"
      label={label}
      description={isCard ? description : undefined}
      variant={variant}
      className={className}
    >
      {/* The row carries the disabled look, so the box does not fade a second time. */}
      <Checkbox {...checkboxProps} className={cn('disabled:opacity-100', isCard && 'mt-0.5', checkboxClassName)} />
    </ChoiceFieldShell>
  );
}

export { CheckboxField };
export type { CheckboxFieldProps, CheckboxFieldVariant };
