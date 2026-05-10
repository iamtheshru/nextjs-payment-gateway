"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import { CardPreview } from "@/components/card/CardPreview";
import { usePayment } from "@/hooks/usePayment";
import { StatusScreen } from "./StatusScreen";

import {
  CardType,
  Currency,
  PaymentFormValues,
} from "@/types";
import { CardInput } from "./CardInput";

export function PaymentForm() {

  const payment = usePayment();

  const [cardType, setCardType] =
    useState<CardType>("unknown");

  const [transactionId, setTransactionId] =
    useState<string>(crypto.randomUUID());

  const {
    register,
    handleSubmit,
    watch,
    formState: {
      errors,
      isValid,
    },
    trigger,
    reset,
  } = useForm<PaymentFormValues>({
    mode: "onChange",

    defaultValues: {
      cardholderName: "",
      cardNumber: "",
      expiry: "",
      cvv: "",
      amount: "",
      currency: "INR",
    },
  });

  const cardholderName = watch("cardholderName");
  const cardNumber = watch("cardNumber");
  const expiry = watch("expiry");
  const amount = watch("amount");
  const currency = watch("currency");

  async function onSubmit(
    data: PaymentFormValues
  ) {

    await payment.processPayment(
      data,
      transactionId
    );
  }

  function handleRetry() {

    payment.resetPayment();

    setTimeout(() => {

      payment.processPayment(
        {
          cardholderName,
          cardNumber,
          expiry,
          cvv: "",
          amount,
          currency,
        },
        transactionId
      );

    }, 0);
  }

  function handleNewPayment() {

    payment.resetPayment();

    reset();

    setCardType("unknown");

    setTransactionId(
      crypto.randomUUID()
    );
  }

  const showStatus = payment.status !== "idle";

  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start lg:items-center w-full max-w-4xl mx-auto">

      {/* Card Preview */}
      <div className="w-full lg:w-[340px] shrink-0">

        <CardPreview
          cardholderName={cardholderName}
          cardNumber={cardNumber}
          expiry={expiry}
          cardType={cardType}
        />
      </div>

      {/* Right Panel */}
      <div className="flex-1 w-full">

        <div className="bg-stone-900/80 border border-stone-800 rounded-2xl p-6 md:p-8 backdrop-blur-sm">

          {/* Header */}
          <div className="mb-6 border-b border-stone-800 pb-5">

            <h2 className="text-white text-2xl font-display tracking-widest">
              PAYMENT DETAILS
            </h2>

            <p className="text-stone-500 text-xs mt-1 font-mono">
              Secure · Encrypted · PCI-DSS Compliant
            </p>
          </div>

          {showStatus ? (

            <StatusScreen
              status={payment.status}
              amount={amount}
              currency={currency as Currency}
              attemptCount={payment.attemptCount}
              failureReason={payment.failureReason}
              canRetry={payment.canRetry}
              onRetry={handleRetry}
              onNewPayment={handleNewPayment}
            />

          ) : (

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-label="Payment form"
            >

              <CardInput
                register={register}
                errors={errors}
                cardType={cardType}
                setCardType={setCardType}
                trigger={trigger}
              />

              <div className="mt-8">

                <button
                  type="submit"
                  disabled={
                    payment.status === "processing" ||
                    !isValid
                  }
                  className="
                    w-full py-4
                    bg-yellow-400
                    text-black
                    font-sans
                    font-bold
                    text-sm
                    tracking-widest
                    uppercase
                    rounded-xl
                    hover:bg-yellow-300
                    active:scale-[0.98]
                    disabled:opacity-40
                    disabled:cursor-not-allowed
                    transition-all
                    duration-200
                    shadow-lg
                    shadow-yellow-400/20
                  "
                >

                  {payment.status === "processing"
                    ? `Processing... (${payment.attemptCount}/${payment.maxRetries})`
                    : "Pay Now"}

                </button>

                <p className="text-stone-600 text-xs text-center mt-3 font-mono">
                  Your card info is encrypted and never stored
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}