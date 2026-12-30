import { useCallback, useEffect, useRef, useState } from 'react';

/** What the last copy came to. */
export enum CopyState {
  Idle = 'idle',
  Copied = 'copied',
  Failed = 'failed',
}

export interface UseCopyToClipboardOptions {
  /** How long the state stays Copied or Failed before it returns to Idle, in ms. */
  resetAfterMs?: number;
}

export interface UseCopyToClipboardResult {
  state: CopyState;
  /** Copies the text and resolves true when the browser took it. */
  copy: (text: string) => Promise<boolean>;
}

const RESET_AFTER_MS = 2000;

/**
 * The older way to copy, for a page without HTTPS or a browser that refuses the clipboard: a field that is not
 * shown, selected, and the browser asked to copy the selection.
 */
function copyThroughSelection(text: string): boolean {
  const field = document.createElement('textarea');
  field.value = text;
  field.readOnly = true;
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.append(field);
  field.select();
  let isCopied = false;
  try {
    isCopied = document.execCommand('copy');
  } catch (error: unknown) {
    console.warn('simpleterms-ui: the browser would not copy through a selection', error);
  }
  field.remove();
  return isCopied;
}

async function writeText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error: unknown) {
    const isCopied = copyThroughSelection(text);
    if (!isCopied) console.warn('simpleterms-ui: the browser would not copy', error);
    return isCopied;
  }
}

/**
 * Copies text and says how it went for a moment: the state a Copy button shows as a tick. It tries the browser's
 * clipboard, then the older copy through a selection, and reports Failed only when both refuse.
 */
export function useCopyToClipboard({
  resetAfterMs = RESET_AFTER_MS,
}: UseCopyToClipboardOptions = {}): UseCopyToClipboardResult {
  const [state, setState] = useState<CopyState>(CopyState.Idle);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    return () => {
      if (timerRef.current !== undefined) clearTimeout(timerRef.current);
    };
  }, []);

  const copy = useCallback(
    async (text: string): Promise<boolean> => {
      const isCopied = await writeText(text);
      setState(isCopied ? CopyState.Copied : CopyState.Failed);
      if (timerRef.current !== undefined) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setState(CopyState.Idle);
      }, resetAfterMs);
      return isCopied;
    },
    [resetAfterMs]
  );

  return { state, copy };
}
