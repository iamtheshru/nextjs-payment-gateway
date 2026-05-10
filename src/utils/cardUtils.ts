import { CardType } from "@/types";


export function detectCardType(cardNumber: string): CardType {
  const cleaned = cardNumber.replace(/\s/g, "");
  if (/^4/.test(cleaned)) return "visa";
  if (/^5[1-5]/.test(cleaned) || /^2[2-7]/.test(cleaned)) return "mastercard";
  if (/^3[47]/.test(cleaned)) return "amex";
  return "unknown";
}


export function formatCardNumber(value: string, cardType: CardType): string {
  const cleaned = value.replace(/\D/g, "");
  if (cardType === "amex") {
    const part1 = cleaned.slice(0, 4);
    const part2 = cleaned.slice(4, 10);
    const part3 = cleaned.slice(10, 15);
    return [part1, part2, part3].filter(Boolean).join(" ");
  }
  const chunks = cleaned.match(/.{1,4}/g) ?? [];
  return chunks.join(" ");
}


export function getCardMaxLength(cardType: CardType): number {
  return cardType === "amex" ? 15 : 16;
}


export function getCvvLength(cardType: CardType): number {
  return cardType === "amex" ? 4 : 3;
}


export function formatExpiry(value: string): string {
  const cleaned = value.replace(/\D/g, "");
  if (cleaned.length <= 2) return cleaned;
  return `${cleaned.slice(0, 2)}/${cleaned.slice(2, 4)}`;
}



export function getCardLast4(cardNumber: string): string {
  return cardNumber.replace(/\s/g, "").slice(-4);
}
