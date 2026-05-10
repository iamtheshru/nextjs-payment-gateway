"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { selectTransaction, initTransactions } from "@/store/paymentSlice";
import { loadTransactions } from "@/utils/storage";
import { Transaction } from "@/types";
import { formatCurrency, formatDate, truncateId } from "@/utils/formatters";
import { CardBadge } from "@/components/card/CardBadge";
import clsx from "clsx";

export function TransactionHistory() {
  const dispatch = useAppDispatch();
  const transactions = useAppSelector((s) => s.payment.transactions);
  const selectedTransaction = useAppSelector((s) => s.payment.selectedTransaction);

  useEffect(() => {
    dispatch(initTransactions(loadTransactions()));
  }, [dispatch]);

  if (transactions.length === 0) {
    return (
      <div className="text-center py-10 text-stone-600 font-mono text-sm">
        No transactions yet
      </div>
    );
  }

  return (
    <>
      <ul className="flex flex-col gap-2" aria-label="Transaction history">
        {transactions.map((tx) => (
          <li key={tx.id}>
            <button
              onClick={() =>
                dispatch(selectTransaction(selectedTransaction?.id === tx.id ? null : tx))
              }
              className={clsx(
                "w-full text-left px-4 py-3 rounded-xl border transition-all duration-150",
                "hover:border-stone-600 hover:bg-stone-800/60",
                selectedTransaction?.id === tx.id
                  ? "border-yellow-400/40 bg-stone-800"
                  : "border-stone-800 bg-stone-900/50"
              )}
              aria-pressed={selectedTransaction?.id === tx.id}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <StatusDot status={tx.status} />
                  <div className="min-w-0">
                    <p className="text-white text-sm font-mono truncate">{truncateId(tx.id)}</p>
                    <p className="text-stone-500 text-xs">{formatDate(tx.timestamp)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <CardBadge cardType={tx.cardType} size="sm" />
                  <div className="text-right">
                    <p className="text-white text-sm font-mono font-semibold">
                      {formatCurrency(tx.amount, tx.currency)}
                    </p>
                    <p
                      className={clsx("text-xs uppercase tracking-wider font-medium", {
                        "text-green-400": tx.status === "success",
                        "text-red-400": tx.status === "failed",
                        "text-yellow-400": tx.status === "timeout",
                      })}
                    >
                      {tx.status}
                    </p>
                  </div>
                </div>
              </div>
            </button>
          </li>
        ))}
      </ul>

      {selectedTransaction && (
        <TransactionDetail
          tx={selectedTransaction}
          onClose={() => dispatch(selectTransaction(null))}
        />
      )}
    </>
  );
}

function StatusDot({ status }: { status: Transaction["status"] }) {
  return (
    <span
      className={clsx("w-2.5 h-2.5 rounded-full shrink-0", {
        "bg-green-400": status === "success",
        "bg-red-500": status === "failed",
        "bg-yellow-400": status === "timeout",
      })}
    />
  );
}

function TransactionDetail({ tx, onClose }: { tx: Transaction; onClose: () => void }) {
  return (
    <div className="mt-4 bg-stone-800/60 border border-stone-700 rounded-xl p-5 animate-slide-up">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-white font-display tracking-wider">TRANSACTION DETAIL</h3>
        <button
          onClick={onClose}
          className="text-stone-500 hover:text-white transition-colors"
          aria-label="Close detail"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        {[
          ["Transaction ID", tx.id],
          ["Status", tx.status.toUpperCase()],
          ["Amount", formatCurrency(tx.amount, tx.currency)],
          ["Card", `•••• ${tx.cardLast4}`],
          ["Cardholder", tx.cardholderName],
          ["Attempts", `${tx.attempts} of 3`],
          ["Timestamp", formatDate(tx.timestamp)],
          ...(tx.failureReason ? [["Failure Reason", tx.failureReason]] : []),
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-stone-500 text-xs uppercase tracking-widest">{label}</dt>
            <dd
              className={clsx("font-mono mt-0.5 break-all", {
                "text-green-400": label === "Status" && tx.status === "success",
                "text-red-400": label === "Status" && tx.status !== "success",
                "text-white": label !== "Status",
              })}
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
