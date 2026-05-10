// ─── Card Types ───────────────────────────────────────────────────────────────
export type CardType = "visa" | "mastercard" | "amex" | "unknown";

export interface CardDetails {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

// ─── Payment Types ─────────────────────────────────────────────────────────────
export type PaymentStatus = "idle" | "processing" | "success" | "failed" | "timeout";

export type Currency = "INR" | "USD";

export interface PaymentPayload {
  transactionId: string;
  cardholderName: string;
  cardNumber: string; // last 4 digits only, never full
  expiry: string;
  amount: number;
  currency: Currency;
  attemptNumber: number;
}

// ─── Transaction Types ─────────────────────────────────────────────────────────
export interface Transaction {
  id: string;
  amount: number;
  currency: Currency;
  status: "success" | "failed" | "timeout";
  timestamp: string;
  cardholderName: string;
  cardLast4: string;
  cardType: CardType;
  failureReason?: string;
  attempts: number;
}

// ─── API Response Types ────────────────────────────────────────────────────────
export interface PayApiSuccessResponse {
  outcome: "success";
  transactionId: string;
  message: string;
}

export interface PayApiFailedResponse {
  outcome: "failed";
  transactionId: string;
  reason: string;
}

export type PayApiResponse = PayApiSuccessResponse | PayApiFailedResponse;

// ─── Form Types ────────────────────────────────────────────────────────────────
export interface PaymentFormValues {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  amount: string;
  currency: Currency;
}

export interface FormErrors {
  cardholderName?: string;
  cardNumber?: string;
  expiry?: string;
  cvv?: string;
  amount?: string;
}
