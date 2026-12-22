'use client';

import { useCallback, useSyncExternalStore } from 'react';
import { HISTORY_LIMIT } from '../constants';
import type { GeneratePostResponse } from '../schema';

const STORAGE_KEY = 'ai-post-generator:history';
const EMPTY: GeneratePostResponse[] = [];

const listeners = new Set<() => void>();
let cache: { raw: string | null; posts: GeneratePostResponse[] } = { raw: null, posts: EMPTY };

/** Minimal shape check: entries saved by an older version or edited by hand are skipped. */
const isStoredPost = (value: unknown): value is GeneratePostResponse => {
  if (typeof value !== 'object' || value === null) return false;
  const post = value as Partial<GeneratePostResponse>;
  return (
    typeof post.id === 'string' &&
    typeof post.content === 'string' &&
    Array.isArray(post.hashtags) &&
    typeof post.generatedAt === 'string' &&
    typeof post.input?.platform === 'string'
  );
};

const readHistory = (): GeneratePostResponse[] => {
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (raw === cache.raw) return cache.posts;

  let posts = EMPTY;
  try {
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    posts = Array.isArray(parsed) ? parsed.filter(isStoredPost) : EMPTY;
  } catch {
    posts = EMPTY;
  }
  cache = { raw, posts };
  return posts;
};

const writeHistory = (posts: GeneratePostResponse[]) => {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  listeners.forEach((notify) => notify());
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  // Keep tabs in sync.
  const onStorage = (event: StorageEvent) => event.key === STORAGE_KEY && listener();
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
};

/** Last generated posts, persisted in localStorage (empty on the server). */
export const usePostHistory = () => {
  const history = useSyncExternalStore(subscribe, readHistory, () => EMPTY);

  const addPost = useCallback((post: GeneratePostResponse) => {
    const withoutDuplicate = readHistory().filter((item) => item.id !== post.id);
    writeHistory([post, ...withoutDuplicate].slice(0, HISTORY_LIMIT));
  }, []);

  const removePost = useCallback((id: string) => {
    writeHistory(readHistory().filter((item) => item.id !== id));
  }, []);

  const clearHistory = useCallback(() => writeHistory([]), []);

  return { history, addPost, removePost, clearHistory };
};
