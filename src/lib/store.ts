"use client";

import { useSyncExternalStore } from "react";
import type { BuiltCV, InterviewReport, TemplateId } from "./types";

// Prototype-only storage in the browser. Phase 1 proper moves this to Supabase
// with user accounts.

export interface SavedCV {
  id: string;
  createdAt: string;
  jobTitle: string;
  template: TemplateId;
  cv: BuiltCV;
}

export interface SavedInterview {
  id: string;
  createdAt: string;
  jobTitle: string;
  questionCount: number;
  report: InterviewReport;
}

export interface StoreState {
  cvs: SavedCV[];
  interviews: SavedInterview[];
}

const KEY = "mos-careers-v1";
const INITIAL: StoreState = { cvs: [], interviews: [] };
const listeners = new Set<() => void>();
let cache: StoreState | null = null;

function read(): StoreState {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(KEY);
    cache = raw ? { ...INITIAL, ...JSON.parse(raw) } : INITIAL;
  } catch {
    cache = INITIAL;
  }
  return cache!;
}

function write(next: StoreState) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Storage blocked: keep the in-memory copy for this visit.
  }
  listeners.forEach((l) => l());
}

export function update(fn: (s: StoreState) => StoreState) {
  write(fn(read()));
}

export function useStore(): StoreState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => INITIAL,
  );
}

export function newId(): string {
  return Math.random().toString(36).slice(2, 10);
}

// Hands a result from one page to the next within the tab.
export function stash<T>(key: string, value: T) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function unstash<T>(key: string): T | null {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
