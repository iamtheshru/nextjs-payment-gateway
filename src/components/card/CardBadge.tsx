"use client";

import { CardType } from "@/types";

interface CardBadgeProps {
  cardType: CardType;
  size?: "sm" | "md";
}

export function CardBadge({ cardType, size = "md" }: CardBadgeProps) {
  const dim = size === "sm" ? "h-6 w-10" : "h-8 w-14";

  if (cardType === "visa") {
    return (
      <div className={`${dim} flex items-center justify-center bg-[#1A1F71] rounded`}>
        <span className="text-white font-bold italic text-xs tracking-tighter">VISA</span>
      </div>
    );
  }

  if (cardType === "mastercard") {
    return (
      <div className={`${dim} flex items-center justify-center rounded`}>
        <div className="flex -space-x-2">
          <div className="w-5 h-5 rounded-full bg-[#EB001B] opacity-90" />
          <div className="w-5 h-5 rounded-full bg-[#F79E1B] opacity-90" />
        </div>
      </div>
    );
  }

  if (cardType === "amex") {
    return (
      <div className={`${dim} flex items-center justify-center bg-[#007BC1] rounded`}>
        <span className="text-white font-bold text-[9px] tracking-tight">AMEX</span>
      </div>
    );
  }

  return (
    <div className={`${dim} flex items-center justify-center bg-stone-700 rounded`}>
      <span className="text-stone-400 font-mono text-[8px]">CARD</span>
    </div>
  );
}
