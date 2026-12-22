'use client';

import { useCallback, useRef, useState } from 'react';
import type { ApiErrorResponse, GeneratePostInput, GeneratePostResponse } from '../schema';

type Status = 'idle' | 'loading' | 'success' | 'error';

const readErrorMessage = async (response: Response) => {
  const body = (await response.json().catch(() => null)) as ApiErrorResponse | null;
  return body?.error ?? 'No se pudo generar el post. Intenta de nuevo.';
};

/** Calls the API route; a new request cancels the one in flight. */
export const useGeneratePost = (onSuccess?: (post: GeneratePostResponse) => void) => {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const generate = useCallback(
    async (input: GeneratePostInput) => {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setStatus('loading');
      setError(null);
      try {
        const response = await fetch('/api/generate-post', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(input),
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(await readErrorMessage(response));

        const post = (await response.json()) as GeneratePostResponse;
        setStatus('success');
        onSuccess?.(post);
      } catch (caught) {
        if (controller.signal.aborted) return;
        setStatus('error');
        setError(caught instanceof Error ? caught.message : 'No se pudo generar el post.');
      }
    },
    [onSuccess],
  );

  return { generate, status, error, isLoading: status === 'loading', clearError: () => setError(null) };
};
