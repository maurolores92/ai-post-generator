'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const RESET_AFTER_MS = 1800;

/** Copies text and exposes which item was copied last, for a short "Copiado" feedback. */
export const useCopyToClipboard = () => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  const copy = useCallback(async (text: string, key = 'default') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopiedKey(null), RESET_AFTER_MS);
      return true;
    } catch {
      return false;
    }
  }, []);

  return { copy, copiedKey };
};
