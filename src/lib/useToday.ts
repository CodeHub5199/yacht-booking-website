"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function today(): string {
  const t = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${t.getFullYear()}-${pad(t.getMonth() + 1)}-${pad(t.getDate())}`;
}

/** Today's local date as YYYY-MM-DD for <input type="date" min>. Empty string during server render. */
export function useToday(): string {
  return useSyncExternalStore(subscribe, today, () => "");
}
