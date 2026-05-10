import { CardType, FormErrors, PaymentFormValues } from "@/types";
import { detectCardType, getCvvLength } from "./cardUtils";


export function validateCardholderName(name: string): string | undefined {
  if (!name.trim()) return "Cardholder name is required";
  if (name.trim().length < 2) return "Name must be at least 2 characters";
  if (!/^[a-zA-Z\s'-]+$/.test(name)) return "Name can only contain letters, spaces, hyphens, and apostrophes";
  return undefined;
}


export function validateCardNumber(cardNumber: string, cardType: CardType): string | undefined {
  const cleaned = cardNumber.replace(/\s/g, "");
  if (!cleaned) return "Card number is required";
  if (cardType === "amex" && cleaned.length !== 15) return "Amex card number must be 15 digits";
  if (cardType !== "amex" && cleaned.length !== 16) return "Card number must be 16 digits";
  if (cardType === "unknown") return "Invalid card number";
  return undefined;
}


export function validateExpiry(expiry: string): string | undefined {
  if (!expiry) return "Expiry date is required";
  if (!/^\d{2}\/\d{2}$/.test(expiry)) return "Use MM/YY format";

  const [monthStr, yearStr] = expiry.split("/");
  const month = parseInt(monthStr, 10);
  const year = parseInt(yearStr, 10) + 2000;

  if (month < 1 || month > 12) return "Invalid month";

  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth() + 1;

  if (year < currentYear || (year === currentYear && month < currentMonth)) {
    return "Card has expired";
  }
  return undefined;
}


export function validateCvv(cvv: string, cardType: CardType): string | undefined {
  const expectedLength = getCvvLength(cardType);
  if (!cvv) return "CVV is required";
  if (!/^\d+$/.test(cvv)) return "CVV must be numeric";
  if (cvv.length !== expectedLength) return `CVV must be ${expectedLength} digits${cardType === "amex" ? " for Amex" : ""}`;
  return undefined;
}


export function validateAmount(amount: string): string | undefined {
  if (!amount) return "Amount is required";
  const num = parseFloat(amount);
  if (isNaN(num)) return "Enter a valid amount";
  if (num <= 0) return "Amount must be greater than 0";
  if (num > 1_000_000) return "Amount cannot exceed 10,00,000";
  return undefined;
}


export function validateForm(values: PaymentFormValues): FormErrors {
  const cardType = detectCardType(values.cardNumber);
  return {
    cardholderName: validateCardholderName(values.cardholderName),
    cardNumber: validateCardNumber(values.cardNumber, cardType),
    expiry: validateExpiry(values.expiry),
    cvv: validateCvv(values.cvv, cardType),
    amount: validateAmount(values.amount),
  };
}


export function isFormValid(errors: FormErrors): boolean {
  return Object.values(errors).every((e) => e === undefined);
}
