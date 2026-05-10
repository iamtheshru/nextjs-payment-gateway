"use client";

import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setStatus,
  incrementAttempt,
  setFailureReason,
  addTransaction,
  updateTransaction,
  resetPayment ,
  MAX_RETRIES,
} from "@/store/paymentSlice";
import { submitPayment, PaymentTimeoutError, PaymentNetworkError } from "@/utils/paymentApi";
import { getCardLast4, detectCardType } from "@/utils/cardUtils";
import { PaymentFormValues, Transaction } from "@/types";

export function usePayment() {
  const dispatch = useAppDispatch();

  const status = useAppSelector((s) => s.payment.status);
  const attemptCount = useAppSelector((s) => s.payment.attemptCount);
  const failureReason = useAppSelector((s) => s.payment.failureReason);
  const transactions = useAppSelector((s) => s.payment.transactions);

  const processPayment = useCallback(
    async (formValues: PaymentFormValues, transactionId: string) => {
      if (status === "processing") return;

      const attemptNumber = attemptCount + 1;
      dispatch(incrementAttempt());
      dispatch(setStatus("processing"));
      dispatch(setFailureReason(null));

      const cardType = detectCardType(formValues.cardNumber);
      const cardLast4 = getCardLast4(formValues.cardNumber);
      const amount = parseFloat(formValues.amount);

      try {
        const result = await submitPayment({
          transactionId,
          cardholderName: formValues.cardholderName,
          cardNumber: cardLast4,
          expiry: formValues.expiry,
          amount,
          currency: formValues.currency,
          attemptNumber,
        });

        if (result.outcome === "success") {
          const tx: Transaction = {
            id: transactionId,
            amount,
            currency: formValues.currency,
            status: "success",
            timestamp: new Date().toISOString(),
            cardholderName: formValues.cardholderName,
            cardLast4,
            cardType,
            attempts: attemptNumber,
          };

          if (transactions.find((t) => t.id === transactionId)) {
            dispatch(updateTransaction({
              id: transactionId,
              updates: { status: "success", attempts: attemptNumber, timestamp: new Date().toISOString() },
            }));
          } else {
            dispatch(addTransaction(tx));
          }

          dispatch(setStatus("success"));
        } else {
          const reason = result.reason ?? "Payment declined";
          dispatch(setFailureReason(reason));

          if (transactions.find((t) => t.id === transactionId)) {
            dispatch(updateTransaction({
              id: transactionId,
              updates: { status: "failed", failureReason: reason, attempts: attemptNumber },
            }));
          } else {
            dispatch(addTransaction({
              id: transactionId,
              amount,
              currency: formValues.currency,
              status: "failed",
              timestamp: new Date().toISOString(),
              cardholderName: formValues.cardholderName,
              cardLast4,
              cardType,
              failureReason: reason,
              attempts: attemptNumber,
            }));
          }

          dispatch(setStatus("failed"));
        }
      } catch (error) {
        let reason = "An unexpected error occurred";
        let errorStatus: "failed" | "timeout" = "failed";

        if (error instanceof PaymentTimeoutError) {
          reason = "Request timed out. The payment gateway did not respond in time.";
          errorStatus = "timeout";
        } else if (error instanceof PaymentNetworkError) {
          reason = error.message;
        }

        dispatch(setFailureReason(reason));

        if (transactions.find((t) => t.id === transactionId)) {
          dispatch(updateTransaction({
            id: transactionId,
            updates: { status: errorStatus, failureReason: reason, attempts: attemptNumber },
          }));
        } else {
          dispatch(addTransaction({
            id: transactionId,
            amount,
            currency: formValues.currency,
            status: errorStatus,
            timestamp: new Date().toISOString(),
            cardholderName: formValues.cardholderName,
            cardLast4,
            cardType,
            failureReason: reason,
            attempts: attemptNumber,
          }));
        }

        dispatch(setStatus(errorStatus));
      }
    },
    [dispatch, status, attemptCount, transactions]
  );

  const canRetry =
    (status === "failed" || status === "timeout") && attemptCount < MAX_RETRIES;

  return {
    status,
    attemptCount,
    failureReason,
    canRetry,
    maxRetries: MAX_RETRIES,
    processPayment,
    resetPayment: () => dispatch(resetPayment()),
  };
}
