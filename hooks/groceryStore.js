"use client";

import { useState, useCallback, useEffect } from "react";
import { INITIAL_ITEMS, COUPONS, AUTO_DISCOUNTS } from "@/library/groceryData";

let _nextId = 200;

function getNextId() {
  return _nextId++;
}

// Safe localStorage helpers (SSR guard)
function loadFromStorage(key, fallback) {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage(key, value) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded – silently ignore
  }
}

export function useGroceryStore() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const [selected, setSelected] = useState(new Set());
  const [history, setHistory] = useState([]);   // undo stack
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage once on client
  useEffect(() => {
    const savedItems    = loadFromStorage("gm_items",    INITIAL_ITEMS);
    const savedSelected = loadFromStorage("gm_selected", []);
    setItems(savedItems);
    setSelected(new Set(savedSelected));
    setHydrated(true);
  }, []);

  // Persist whenever items / selected change
  useEffect(() => {
    if (!hydrated) return;
    saveToStorage("gm_items", items);
  }, [items, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    saveToStorage("gm_selected", [...selected]);
  }, [selected, hydrated]);

  // ---------- History helpers ----------
  const snapshot = useCallback(() => {
    return { items: [...items], selected: new Set(selected) };
  }, [items, selected]);

  const pushHistory = useCallback((snap) => {
    setHistory((h) => [...h.slice(-29), snap]);
  }, []);

  // ---------- Actions ----------
  const toggleSelect = useCallback((id) => {
    const snap = { items: [...items], selected: new Set(selected) };
    pushHistory(snap);
    setSelected((s) => {
      const n = new Set(s);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }, [items, selected, pushHistory]);

  const addItem = useCallback(({ name, price, category }) => {
    pushHistory({ items: [...items], selected: new Set(selected) });
    const item = { id: getNextId(), name: name.trim(), price, category };
    setItems((prev) => [...prev, item]);
    return item;
  }, [items, selected, pushHistory]);

  const deleteItem = useCallback((id) => {
    pushHistory({ items: [...items], selected: new Set(selected) });
    setItems((prev) => prev.filter((x) => x.id !== id));
    setSelected((s) => { const n = new Set(s); n.delete(id); return n; });
  }, [items, selected, pushHistory]);

  const undo = useCallback(() => {
    setHistory((h) => {
      if (!h.length) return h;
      const prev = h[h.length - 1];
      setItems(prev.items);
      setSelected(prev.selected);
      return h.slice(0, -1);
    });
  }, []);

  // const resetAll = useCallback(() => {
  //   pushHistory({ items: [...items], selected: new Set(selected) });
  //   setItems(INITIAL_ITEMS);
  //   setSelected(new Set());
  // }, [items, selected, pushHistory]);

  // ---------- Derived cart values ----------
  const cartItems = items.filter((i) => selected.has(i.id));
  const subtotal   = cartItems.reduce((s, i) => s + i.price, 0);
  const autoDiscount   = AUTO_DISCOUNTS.find((t) => subtotal >= t.min);
  const autoDiscPercoupon = autoDiscount?.pct ?? 0;

  return {
    items,
    selected,
    cartItems,
    subtotal,
    autoDiscPercoupon,
    historyLength: history.length,
    toggleSelect,
    addItem,
    deleteItem,
    undo,
    // resetAll,
    hydrated,
  };
}
