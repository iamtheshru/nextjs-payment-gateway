import { NextRequest, NextResponse } from "next/server";
import { PayApiResponse } from "@/types";

const FAILURE_REASONS = [
  "Insufficient funds",
  "Card declined by issuer",
  "Transaction limit exceeded",
  "Card reported lost or stolen",
  "Invalid card details",
];

function randomFailureReason(): string {
  return FAILURE_REASONS[Math.floor(Math.random() * FAILURE_REASONS.length)];
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(req: NextRequest): Promise<NextResponse<PayApiResponse>> {
  const body = await req.json();
  const { transactionId } = body as { transactionId: string };

  await sleep(500 + Math.random() * 1000);

  const roll = Math.random();

  if (roll < 0.60) {
    return NextResponse.json({
      outcome: "success",
      transactionId,
      message: "Payment authorised successfully",
    });
  } else if (roll < 0.85) {
    return NextResponse.json({
      outcome: "failed",
      transactionId,
      reason: randomFailureReason(),
    });
  } else {
    await sleep(8000);
    return NextResponse.json({
      outcome: "failed",
      transactionId,
      reason: "Gateway timeout",
    });
  }
}
