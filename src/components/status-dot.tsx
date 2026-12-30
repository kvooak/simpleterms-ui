import { cn } from '../lib/utils';

type StatusDotTone = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info';
type StatusDotSize = 'sm' | 'md';

interface StatusDotProps {
  tone?: StatusDotTone;
  /** 6 or 8 px. */
  size?: StatusDotSize;
  /** A ring in place of a filled dot: a state that is held, not running. */
  hollow?: boolean;
  /** A second dot that widens and fades behind it: something is live. Still where less movement is asked for. */
  pulse?: boolean;
  className?: string;
}

const TONE_CLASS: Record<StatusDotTone, string> = {
  neutral: 'text-muted-foreground',
  primary: 'text-primary',
  success: 'text-gb-green',
  warning: 'text-gb-yellow',
  error: 'text-gb-red',
  info: 'text-gb-blue',
};

const SIZE_CLASS: Record<StatusDotSize, string> = {
  sm: 'size-1.5',
  md: 'size-2',
};

/**
 * A dot that marks a state beside its words. The words carry the meaning, so the dot is hidden from a screen
 * reader.
 */
function StatusDot({ tone = 'neutral', size = 'sm', hollow = false, pulse = false, className }: StatusDotProps) {
  return (
    <span
      data-slot="status-dot"
      aria-hidden="true"
      className={cn('relative inline-flex shrink-0', SIZE_CLASS[size], TONE_CLASS[tone], className)}
    >
      {pulse && (
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-current opacity-60 motion-reduce:hidden" />
      )}
      <span
        className={cn('relative inline-flex size-full rounded-full', hollow ? 'border border-current' : 'bg-current')}
      />
    </span>
  );
}

export { StatusDot };
export type { StatusDotProps, StatusDotSize, StatusDotTone };
