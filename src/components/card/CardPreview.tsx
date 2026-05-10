"use client";

import { CardType } from "@/types";
import { CardBadge } from "./CardBadge";

interface CardPreviewProps {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cardType: CardType;
}

function displayCardNumber(cardNumber: string, cardType: CardType): string {
  const cleaned = cardNumber.replace(/\s/g, "");
  if (!cleaned) {
    return cardType === "amex" ? "•••• •••••• •••••" : "•••• •••• •••• ••••";
  }

  if (cardType === "amex") {
    const p1 = cleaned.slice(0, 4).padEnd(4, "•");
    const p2 = cleaned.slice(4, 10).padEnd(6, "•");
    const p3 = cleaned.slice(10, 15).padEnd(5, "•");
    return `${p1} ${p2} ${p3}`;
  }

  const padded = cleaned.padEnd(16, "•");
  return `${padded.slice(0, 4)} ${padded.slice(4, 8)} ${padded.slice(8, 12)} ${padded.slice(12, 16)}`;
}

export function CardPreview({ cardholderName, cardNumber, expiry, cardType }: CardPreviewProps) {
  const gradients: Record<CardType, string> = {
    visa: "from-[#1A1F71] via-[#2B3299] to-[#0F3460]",
    mastercard: "from-[#1a1a2e] via-[#16213e] to-[#0f3460]",
    amex: "from-[#007BC1] via-[#005a8e] to-[#003d62]",
    unknown: "from-stone-800 via-stone-700 to-stone-900",
  };

  return (
    <div
      className={`relative w-full aspect-[1.586/1] max-w-sm mx-auto rounded-2xl bg-gradient-to-br ${gradients[cardType]} p-6 shadow-2xl overflow-hidden select-none`}
      aria-hidden="true"
    >
      {/* Shimmer overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-white/10 to-transparent pointer-events-none" />
      {/* Decorative circles */}
      <div className="absolute -top-8 -right-8 w-40 h-40 rounded-full bg-white/5" />
      <div className="absolute -bottom-10 -left-6 w-32 h-32 rounded-full bg-white/5" />

      {/* Chip */}
      <div className="absolute top-6 left-6">
        <div className="w-10 h-8 rounded bg-gradient-to-br from-yellow-300 to-yellow-500 opacity-90 grid grid-cols-3 grid-rows-3 gap-px p-1">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="bg-yellow-600/50 rounded-sm" />
          ))}
        </div>
      </div>

      {/* Card brand badge */}
      <div className="absolute top-5 right-5">
        <CardBadge cardType={cardType} size="md" />
      </div>

      {/* Card number */}
      <div className="absolute bottom-16 left-6 right-6">
        <p className="font-mono text-white text-lg tracking-[0.2em] drop-shadow">
          {displayCardNumber(cardNumber, cardType)}
        </p>
      </div>

      {/* Cardholder / expiry */}
      <div className="absolute bottom-5 left-6 right-6 flex justify-between items-end">
        <div>
          <p className="text-white/50 text-[9px] uppercase tracking-widest mb-0.5">Card Holder</p>
          <p className="text-white font-sans text-sm uppercase tracking-wider truncate max-w-[180px]">
            {cardholderName || "YOUR NAME"}
          </p>
        </div>
        <div className="text-right">
          <p className="text-white/50 text-[9px] uppercase tracking-widest mb-0.5">Expires</p>
          <p className="text-white font-mono text-sm">{expiry || "MM/YY"}</p>
        </div>
      </div>
    </div>
  );
}
