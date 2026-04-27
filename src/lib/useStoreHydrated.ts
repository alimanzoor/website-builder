"use client"

import { useSyncExternalStore } from "react"

import { useAppStore } from "./store"

// Subscribes to Zustand's persist hydration so callers can render a skeleton
// while localStorage is still being read. SSR snapshot is `false`, so the
// server-rendered HTML matches the client's pre-hydration paint.
const subscribe = (cb: () => void) =>
  useAppStore.persist.onFinishHydration(cb)
const getSnapshot = () => useAppStore.persist.hasHydrated()
const getServerSnapshot = () => false

export function useStoreHydrated(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
