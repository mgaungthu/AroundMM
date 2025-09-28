import type { ListingDetail } from "@/types";

export function calcPriceRange(nums: number[]) {
  const valid = nums.filter((n) => Number.isFinite(n) && n > 0);
  if (!valid.length) return undefined;
  const min = Math.min(...valid);
  const max = Math.max(...valid);
  return min === max ? `₭ ${min}` : `₭ ${min} - ₭ ${max}`;
}

export function isAlwaysOpen(listing: ListingDetail) {
  const hours = listing.get_business_hour || [];
  if (!hours.length) return false;

  if (hours.length >= 7) {
    const first = `${hours[0].start_time}-${hours[0].end_time}`;
    const allSame = hours.every(
      (h) => `${h.start_time}-${h.end_time}` === first
    );
    if (allSame && (first === "00:00-23:59" || first === "00:00-24:00")) {
      return true;
    }
    return false;
  }

  return false;
}