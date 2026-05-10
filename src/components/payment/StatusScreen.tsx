"use client";

import { useEffect, useRef } from "react";
import { PaymentStatus } from "@/types";
import { MAX_RETRIES } from "@/store/paymentSlice";
import { formatCurrency } from "@/utils/formatters";

interface StatusScreenProps {
  status: PaymentStatus;
  amount: string;
  currency: "INR" | "USD";
  attemptCount: number;
  failureReason: string | null;
  canRetry: boolean;
  onRetry: () => void;
  onNewPayment: () => void;
}

export function StatusScreen({
  status,
  amount,
  currency,
  attemptCount,
  failureReason,
  canRetry,
  onRetry,
  onNewPayment,
}: StatusScreenProps) {
  const focusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (status !== "processing" && status !== "idle") {
      focusRef.current?.focus();
    }
  }, [status]);

  if (status === "processing") {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-6 animate-fade-in">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-stone-700" />
          <div className="absolute inset-0 rounded-full border-4 border-yellow-400 border-t-transparent animate-spin" />
        </div>
        <div className="text-center">
          <p className="text-white text-xl font-display tracking-wider">PROCESSING</p>
          <p className="text-stone-400 text-sm mt-1">
            Attempt {attemptCount} of {MAX_RETRIES} · Do not close this page
          </p>
        </div>
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-yellow-400 animate-bounce"
              style={{ animationDelay: `${i * 150}ms` }}
            />
          ))}
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div
        ref={focusRef}
        tabIndex={-1}
        className="flex flex-col items-center justify-center py-10 gap-6 animate-slide-up outline-none"
      >
        <div className="w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center">
          <svg className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="text-center">
          <p className="text-green-400 text-2xl font-display tracking-wider">PAYMENT SUCCESSFUL</p>
          <p className="text-white text-3xl font-mono mt-2">
            {amount ? formatCurrency(parseFloat(amount), currency) : "—"}
          </p>
          <p className="text-stone-400 text-sm mt-2">Transaction completed successfully</p>
        </div>
        <button
          onClick={onNewPayment}
          className="mt-2 px-8 py-3 bg-yellow-400 text-black font-sans font-bold rounded-lg hover:bg-yellow-300 transition-colors text-sm tracking-wide"
        >
          New Payment
        </button>
      </div>
    );
  }

  if (status === "failed" || status === "timeout") {
    const isTimeout = status === "timeout";
    return (
      <div
        ref={focusRef}
        tabIndex={-1}
        className="flex flex-col items-center justify-center py-10 gap-5 animate-slide-up outline-none"
      >
        <div className="w-20 h-20 rounded-full bg-red-500/20 border-2 border-red-500 flex items-center justify-center">
          {isTimeout ? (
            <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          ) : (
            <svg className="w-10 h-10 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          )}
        </div>
        <div className="text-center">
          <p className="text-red-400 text-2xl font-display tracking-wider">
            {isTimeout ? "REQUEST TIMED OUT" : "PAYMENT FAILED"}
          </p>
          {failureReason && (
            <p className="text-stone-300 text-sm mt-2 max-w-xs">{failureReason}</p>
          )}
          <p className="text-stone-500 text-xs mt-3">
            Attempt {attemptCount} of {MAX_RETRIES}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs">
          {canRetry ? (
            <button
              onClick={onRetry}
              className="flex-1 px-6 py-3 bg-yellow-400 text-black font-sans font-bold rounded-lg hover:bg-yellow-300 transition-colors text-sm tracking-wide"
            >
              Retry Payment
            </button>
          ) : (
            <p className="text-red-400 text-sm text-center font-medium">
              Maximum retries reached. Please start a new payment.
            </p>
          )}
          <button
            onClick={onNewPayment}
            className="flex-1 px-6 py-3 bg-stone-800 text-stone-300 border border-stone-700 font-sans font-medium rounded-lg hover:bg-stone-700 transition-colors text-sm"
          >
            New Payment
          </button>
        </div>
      </div>
    );
  }

  return null;
}
