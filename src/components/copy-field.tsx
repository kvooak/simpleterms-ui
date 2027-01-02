import * as React from 'react';
import { IconButton } from './button';
import { CopyGlyph, statusWords } from './copy-parts';
import { CopyState, useCopyToClipboard } from '../hooks/use-copy-to-clipboard';
import { cn } from '../lib/utils';
import type { CopyLabels } from './copy-parts';

type CopyFieldKind = 'text' | 'command';

/* The parts that reach the field's corners follow them, inside its border. */
const BUTTON_CORNERS = 'rounded-none rounded-r-[calc(var(--shape-control)-1px)]';
const BUTTON_CORNERS_OVER_WORDS = 'rounded-none rounded-tr-[calc(var(--shape-control)-1px)]';

interface CopyFieldProps extends CopyLabels {
  /** The line a press copies, shown whole: it wraps and is never cut. */
  value: string;
  /** 'command' opens the line with the terminal's sign, which is drawn and never copied. */
  kind?: CopyFieldKind;
  /** Called after the browser took the line. */
  onCopied?: (value: string) => void;
  /** Layout only (width, margin). */
  className?: string;
}

function selectContents(node: HTMLElement): void {
  const range = document.createRange();
  range.selectNodeContents(node);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}

/**
 * A line to paste somewhere else, with its Copy button at the line's end: one field at every width, and nothing
 * moves when the line is copied. Where the browser will not copy, the line is selected and the field says so,
 * which leaves the keypress to the person.
 */
function CopyField({
  value,
  kind = 'text',
  label = 'Copy',
  copiedLabel = 'Copied',
  failedLabel = 'Selected: press Ctrl+C or Cmd+C to copy',
  onCopied,
  className,
}: CopyFieldProps) {
  const { state, copy } = useCopyToClipboard();
  const lineRef = React.useRef<HTMLSpanElement>(null);
  const name = state === CopyState.Copied ? copiedLabel : label;
  const hasFailed = state === CopyState.Failed;

  const handleClick = (): void => {
    void copy(value).then((isCopied) => {
      if (isCopied) {
        onCopied?.(value);
        return;
      }
      if (lineRef.current !== null) selectContents(lineRef.current);
    });
  };

  return (
    <div
      data-slot="copy-field"
      data-state={state}
      className={cn('grid grid-cols-[minmax(0,1fr)_auto] rounded-control border border-border bg-background', className)}
    >
      <code className="min-w-0 self-center px-3 py-2 font-mono text-sm whitespace-pre-wrap [overflow-wrap:anywhere]">
        {kind === 'command' && (
          <span className="text-muted-foreground select-none" aria-hidden="true">
            {'$ '}
          </span>
        )}
        <span ref={lineRef}>{value}</span>
      </code>
      <IconButton
        type="button"
        data-slot="copy-button"
        data-state={state}
        aria-label={name}
        title={name}
        onClick={handleClick}
        className={cn(
          hasFailed ? BUTTON_CORNERS_OVER_WORDS : BUTTON_CORNERS,
          // On a touch screen the button keeps the line's height too, so that its corners meet the field's.
          'next:touch:h-auto next:touch:min-h-11',
          'h-auto min-h-10 w-10 self-stretch border-0 border-l border-border bg-secondary text-foreground',
          'hover:bg-foreground hover:text-background dark:hover:bg-foreground',
          'data-[state=copied]:bg-primary data-[state=copied]:text-primary-foreground'
        )}
      >
        <CopyGlyph state={state} />
      </IconButton>
      <p
        role="status"
        className={cn(
          hasFailed
            ? 'col-span-2 rounded-b-[calc(var(--shape-control)-1px)] border-t border-border bg-secondary px-3 py-1.5 text-sm'
            : 'sr-only'
        )}
      >
        {statusWords(state, copiedLabel, failedLabel)}
      </p>
    </div>
  );
}

export { CopyField };
export type { CopyFieldKind, CopyFieldProps };
