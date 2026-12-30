import * as React from 'react';
import { IconButton } from './button';
import { CopyGlyph, statusWords } from './copy-parts';
import { CopyState, useCopyToClipboard } from '../hooks/use-copy-to-clipboard';
import { cn } from '../lib/utils';
import type { CopyLabels } from './copy-parts';

interface CopyButtonProps
  extends Omit<React.ComponentProps<typeof IconButton>, 'value' | 'children' | 'onClick'>, CopyLabels {
  /** The text a press copies. */
  value: string;
  /** Called after the browser took the text. */
  onCopied?: (value: string) => void;
}

/**
 * An icon button that copies `value`. A press turns its two sheets into a tick for two seconds, and a screen
 * reader is told what happened. The labels are plain words so that a consumer passes its own language.
 */
function CopyButton({
  value,
  label = 'Copy',
  copiedLabel = 'Copied',
  failedLabel = 'Could not copy',
  onCopied,
  className,
  ...props
}: CopyButtonProps) {
  const { state, copy } = useCopyToClipboard();
  const name = state === CopyState.Copied ? copiedLabel : label;

  const handleClick = (): void => {
    void copy(value).then((isCopied) => {
      if (isCopied) onCopied?.(value);
    });
  };

  return (
    <>
      <IconButton
        type="button"
        data-slot="copy-button"
        data-state={state}
        aria-label={name}
        title={name}
        onClick={handleClick}
        className={cn('data-[state=copied]:text-signal-success data-[state=failed]:text-destructive', className)}
        {...props}
      >
        <CopyGlyph state={state} />
      </IconButton>
      <span className="sr-only" role="status">
        {statusWords(state, copiedLabel, failedLabel)}
      </span>
    </>
  );
}

export { CopyButton };
export type { CopyButtonProps, CopyLabels };
