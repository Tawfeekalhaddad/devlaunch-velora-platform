export interface CheckoutLineItem {
  priceId: string;
  quantity: number;
}

export function buildStripeSessionRequest(items: CheckoutLineItem[], customerEmail: string) {
  if (!items.length) {
    throw new Error("At least one line item is required for checkout.");
  }
  return {
    mode: "subscription" as const,
    customer_email: customerEmail,
    line_items: items,
    success_url: "https://velora.example/success",
    cancel_url: "https://velora.example/cancel",
  };
}
