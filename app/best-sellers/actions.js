"use server";

import { fetchBestsellers } from "@/lib/api";

export async function loadBestSellers({ range, from, to }) {
  if (["7d", "30d", "90d", "365d"].includes(range)) {
    return fetchBestsellers(range, 40);
  }
  const isDate = (value) =>
    typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
  if (!isDate(from) || !isDate(to) || from > to) {
    throw new Error("Invalid best-seller date range");
  }
  return fetchBestsellers({ from, to }, 40);
}
