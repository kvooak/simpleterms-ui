import * as React from 'react';
import { cn } from '../lib/utils';
import { NEXT_TONE_TEXT } from './next-look-parts';

type AlertTone = 'error' | 'warning' | 'success' | 'info';

interface AlertProps extends Omit<React.ComponentProps<'div'>, 'title'> {
  tone?: AlertTone;
  /** A line in bold above the words. */
  title?: React.ReactNode;
  /** Stands before the words. */
  icon?: React.ReactNode;
  /** Stands at the end: the button that answers the notice. */
  action?: React.ReactNode;
}

const TONE_CLASS: Record<AlertTone, string> = {
  error: cn('border-gb-red/40 bg-gb-red/10 text-gb-red', NEXT_TONE_TEXT.red),
  warning: cn('border-gb-yellow/40 bg-gb-yellow/10 text-gb-yellow', NEXT_TONE_TEXT.yellow),
  success: cn('border-gb-green/40 bg-gb-green/10 text-gb-green', NEXT_TONE_TEXT.green),
  info: cn('border-gb-blue/40 bg-gb-blue/10 text-gb-blue', NEXT_TONE_TEXT.blue),
};

/**
 * A notice inside the page: something failed, needs care, went well, or is worth knowing. An error interrupts a
 * screen reader; the other tones wait their turn.
 */
function Alert({ tone = 'info', title, icon, action, className, children, ...props }: AlertProps) {
  return (
    <div
      data-slot="alert"
      data-tone={tone}
      role={tone === 'error' ? 'alert' : 'status'}
      className={cn('flex items-start gap-2 rounded-card border p-2 text-sm', TONE_CLASS[tone], className)}
      {...props}
    >
      {icon !== undefined && <span className="mt-0.5 shrink-0 [&>svg]:size-4">{icon}</span>}
      <div className="min-w-0 flex-1">
        {title !== undefined && <p className="font-semibold">{title}</p>}
        {children}
      </div>
      {action !== undefined && <div className="shrink-0 next:text-foreground">{action}</div>}
    </div>
  );
}

export { Alert };
export type { AlertProps, AlertTone };
