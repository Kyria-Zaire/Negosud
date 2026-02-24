'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { Article } from '@stive/api-client';

type PanierEntry = { article: Article; quantity: number };

const PanierContext = createContext<{
  items: PanierEntry[];
  add: (article: Article, quantity?: number) => void;
  updateQuantity: (articleId: string, quantity: number) => void;
  remove: (articleId: string) => void;
  clear: () => void;
} | null>(null);

const STORAGE_KEY = 'negosud-panier';

function loadStored(): PanierEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as { article: Article; quantity: number }[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function storeItems(items: PanierEntry[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

export function PanierProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<PanierEntry[]>([]);

  useEffect(() => {
    setItems(loadStored());
  }, []);

  const add = useCallback((article: Article, quantity = 1) => {
    setItems((prev) => {
      const i = prev.findIndex((e) => e.article.id === article.id);
      let next: PanierEntry[];
      if (i >= 0) {
        next = [...prev];
        next[i] = { ...next[i], quantity: next[i].quantity + quantity };
      } else {
        next = [...prev, { article, quantity }];
      }
      storeItems(next);
      return next;
    });
  }, []);

  const updateQuantity = useCallback((articleId: string, quantity: number) => {
    setItems((prev) => {
      if (quantity <= 0) {
        const next = prev.filter((e) => e.article.id !== articleId);
        storeItems(next);
        return next;
      }
      const next = prev.map((e) =>
        e.article.id === articleId ? { ...e, quantity } : e
      );
      storeItems(next);
      return next;
    });
  }, []);

  const remove = useCallback((articleId: string) => {
    setItems((prev) => {
      const next = prev.filter((e) => e.article.id !== articleId);
      storeItems(next);
      return next;
    });
  }, []);

  const clear = useCallback(() => {
    setItems([]);
    storeItems([]);
  }, []);

  const value = useMemo(
    () => ({ items, add, updateQuantity, remove, clear }),
    [items, add, updateQuantity, remove, clear]
  );

  return (
    <PanierContext.Provider value={value}>{children}</PanierContext.Provider>
  );
}

export function usePanier() {
  const ctx = useContext(PanierContext);
  if (!ctx) throw new Error('usePanier must be used within PanierProvider');
  return ctx;
}
