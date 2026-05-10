"use client";

import {
  CardType,
  Currency,
  PaymentFormValues,
} from "@/types";

import {
  FieldErrors,
  UseFormRegister,
  UseFormTrigger,
} from "react-hook-form";

import { InputField } from "@/components/ui/InputField";
import { CardBadge } from "@/components/card/CardBadge";

import {
  validateCardholderName,
  validateCardNumber,
  validateExpiry,
  validateCvv,
  validateAmount,
} from "@/utils/validation";

import {
  detectCardType,
  formatCardNumber,
  formatExpiry,
  getCardMaxLength,
  getCvvLength,
} from "@/utils/cardUtils";

interface CardInputProps {
  register: UseFormRegister<PaymentFormValues>;
  errors: FieldErrors<PaymentFormValues>;
  cardType: CardType;
  setCardType: (type: CardType) => void;
  trigger: UseFormTrigger<PaymentFormValues>;
}

const CURRENCIES: Currency[] = [
  "INR",
  "USD",
];

export function CardInput({
  register,
  errors,
  cardType,
  setCardType,
  trigger,
}: CardInputProps) {

  return (

    <div className="flex flex-col gap-5">

      <InputField
        label="Cardholder Name"
        id="cardholderName"
        type="text"
        placeholder="John Doe"
        autoComplete="cc-name"
        error={
          errors.cardholderName?.message
        }
        {...register("cardholderName", {
          onBlur: () => { trigger("cardholderName"); },
          validate:
            validateCardholderName,
        }
        )}
      />

      <InputField
        label="Card Number"
        id="cardNumber"
        type="text"
        inputMode="numeric"
        autoComplete="cc-number"

        placeholder={
          cardType === "amex"
            ? "3782 822463 10005"
            : "4242 4242 4242 4242"
        }

        error={
          errors.cardNumber?.message
        }

        rightElement={
          <CardBadge
            cardType={cardType}
            size="sm"
          />
        }

        {...register(
          "cardNumber",
          {
            onBlur: () => {
              trigger(
                "cardNumber"
              );
            },

            onChange: (e) => {

              const cleaned =
                e.target.value
                  .replace(/\D/g, "");

              const detected =
                detectCardType(
                  cleaned
                );

              setCardType(
                detected
              );

              const maxLength =
                getCardMaxLength(
                  detected
                );

              const limited =
                cleaned.slice(
                  0,
                  maxLength
                );

              const formatted =
                formatCardNumber(
                  limited,
                  detected
                );

              e.target.value =
                formatted;
            },

            validate: (value) =>
              validateCardNumber(
                value,
                cardType
              ),
          }
        )}
      />

      <div className="grid grid-cols-2 gap-4">

        <InputField
          label="Expiry Date"
          id="expiry"
          type="text"
          inputMode="numeric"
          placeholder="MM/YY"
          autoComplete="cc-exp"
          maxLength={5}

          error={
            errors.expiry?.message
          }

          {...register(
            "expiry",
            {
              onBlur: () => {
                trigger(
                  "expiry"
                );
              },

              onChange: (e) => {

                const cleaned =
                  e.target.value
                    .replace(/\D/g, "")
                    .slice(0, 4);

                e.target.value =
                  formatExpiry(
                    cleaned
                  );
              },

              validate:
                validateExpiry,
            }
          )}
        />

        <InputField
          label={`CVV${cardType === "amex"
            ? " (4 digits)"
            : ""
            }`}

          id="cvv"
          type="password"
          inputMode="numeric"

          placeholder={
            cardType === "amex"
              ? "••••"
              : "•••"
          }

          autoComplete="cc-csc"

          error={
            errors.cvv?.message
          }

          maxLength={
            getCvvLength(
              cardType
            )
          }

          {...register(
            "cvv",
            {
              onBlur: () => {
                trigger("cvv");
              },

              onChange: (e) => {
                e.target.value =
                  e.target.value
                    .replace(/\D/g, "")
                    .slice(
                      0,
                      getCvvLength(
                        cardType
                      )
                    );
              },

              validate: (value) =>
                validateCvv(
                  value,
                  cardType
                ),
            }
          )}
        />
      </div>

      <div className="flex gap-3">

        <div className="flex-1">

          <InputField
            label="Amount"
            id="amount"
            type="number"
            inputMode="decimal"
            placeholder="0.00"
            min="0.01"
            step="0.01"

            error={
              errors.amount?.message
            }

            {...register(
              "amount",
              {
                onBlur: () => {
                  trigger(
                    "amount"
                  );
                },

                validate:
                  validateAmount,
              }
            )}
          />
        </div>

        <div className="flex flex-col gap-1 min-w-[90px]">

          <label
            htmlFor="currency"
            className="
              text-xs
              font-medium
              text-stone-400
              uppercase
              tracking-widest
            "
          >
            Currency
          </label>

          <select
            id="currency"

            className="
              h-[46px]
              bg-stone-900
              border
              border-stone-700
              text-white
              rounded-lg
              px-3
              text-sm
              font-mono
              focus:outline-none
              focus:ring-2
              focus:ring-yellow-400/30
              focus:border-yellow-400/60
              transition-all
            "

            {...register("currency")}
          >

            {CURRENCIES.map((c) => (

              <option
                key={c}
                value={c}
              >
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}