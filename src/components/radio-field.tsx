import * as React from 'react';
import { ChoiceFieldShell } from './choice-field-parts';
import { RadioGroupItem } from './radio-group';
import { cn } from '../lib/utils';

type RadioFieldVariant = 'row' | 'card';

interface RadioFieldProps extends Omit<React.ComponentProps<typeof RadioGroupItem>, 'className'> {
  /** Primary label text. */
  label: React.ReactNode;
  /** Optional secondary line under the label, in either variant. */
  description?: React.ReactNode;
  /** 'row' (default) is an inline row; 'card' is a bordered tile. */
  variant?: RadioFieldVariant;
  /** Class applied to the clickable wrapper (the whole row). */
  className?: string;
  /** Class applied to the radio itself. */
  radioClassName?: string;
}

/**
 * A radio paired with its label as a single clickable target, for use inside a `RadioGroup`. The text of the
 * wrapping `<label>`, the description included, is the radio's accessible name.
 */
function RadioField({
  label,
  description,
  variant = 'row',
  className,
  radioClassName,
  ...radioProps
}: RadioFieldProps) {
  const isTopAligned = variant === 'card' || description !== undefined;

  return (
    <ChoiceFieldShell
      slot="radio-field"
      label={label}
      description={description}
      variant={variant}
      className={className}
    >
      {/* The row carries the disabled look, so the radio does not fade a second time. */}
      <RadioGroupItem
        {...radioProps}
        className={cn('disabled:opacity-100', isTopAligned && 'mt-0.5', radioClassName)}
      />
    </ChoiceFieldShell>
  );
}

export { RadioField };
export type { RadioFieldProps, RadioFieldVariant };
