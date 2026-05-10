import { PaymentPayload, PayApiResponse } from "@/types";

const TIMEOUT_MS = 6000;

export class PaymentTimeoutError extends Error {
  constructor() {
    super("Payment request timed out");
    this.name = "PaymentTimeoutError";
  }
}

export class PaymentNetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PaymentNetworkError";
  }
}

export async function submitPayment(payload: PaymentPayload): Promise<PayApiResponse> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch("/api/pay", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new PaymentNetworkError(`Server responded with status ${response.status}`);
    }

    const data: PayApiResponse = await response.json();
    return data;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new PaymentTimeoutError();
    }
    if (error instanceof PaymentTimeoutError || error instanceof PaymentNetworkError) {
      throw error;
    }
    throw new PaymentNetworkError("Unable to connect to payment gateway. Check your connection.");
  }
}
