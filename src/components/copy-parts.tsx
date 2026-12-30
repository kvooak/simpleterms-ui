import { CheckIcon, CopyIcon } from 'lucide-react';
import { CopyState } from '../hooks/use-copy-to-clipboard';
import { cn } from '../lib/utils';

/* What CopyButton and CopyField share. Not exported from the kit's index. */

interface CopyLabels {
  /** The button's name at rest. */
  label?: string;
  /** Said, and shown as the button's name, once the text is copied. */
  copiedLabel?: string;
  /** Said when the browser would not copy. */
  failedLabel?: string;
}

interface CopyGlyphProps {
  state: CopyState;
}

/** Two sheets at rest, a tick once copied. Both stand in one place, so the button never changes size. */
function CopyGlyph({ state }: CopyGlyphProps) {
  const isCopied = state === CopyState.Copied;
  return (
    <span className="grid place-items-center" aria-hidden="true">
      <CopyIcon
        className={cn('col-start-1 row-start-1 transition-[opacity,scale]', isCopied && 'scale-50 opacity-0')}
      />
      <CheckIcon
        strokeWidth={3}
        className={cn('col-start-1 row-start-1 transition-[opacity,scale]', !isCopied && 'scale-50 opacity-0')}
      />
    </span>
  );
}

function statusWords(state: CopyState, copiedLabel: string, failedLabel: string): string {
  if (state === CopyState.Copied) return copiedLabel;
  if (state === CopyState.Failed) return failedLabel;
  return '';
}

export { CopyGlyph, statusWords };
export type { CopyLabels };
