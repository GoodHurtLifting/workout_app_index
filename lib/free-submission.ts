// Free completion is an intake milestone, never a payment or editorial decision.
export function freeSubmissionUpdate(previous: {
  kind?: string; deletedAt?: number; freeSubmittedAt?: number;
  listingPurchasedAt?: number; listingPaymentStatus?: string;
}, orderStatus: string | undefined, now: number) {
  if (previous.kind !== "app" || previous.deletedAt) throw new Error("Submission unavailable");
  if (previous.freeSubmittedAt) return { freeSubmittedAt: previous.freeSubmittedAt };
  if (previous.listingPurchasedAt || ["creating", "checkout_open", "pending", "paid", "refunded", "partially_refunded"].includes(orderStatus ?? "") ||
      ["checkout_open", "pending", "paid", "refunded", "partially_refunded"].includes(previous.listingPaymentStatus ?? "")) {
    throw new Error("Check existing payment");
  }
  return { freeSubmittedAt: now };
}
