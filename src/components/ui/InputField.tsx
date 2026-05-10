"use client";

import {
  InputHTMLAttributes,
  forwardRef,
} from "react";

import clsx from "clsx";

interface InputFieldProps
  extends InputHTMLAttributes<HTMLInputElement> {

  label: string;
  error?: string;
  rightElement?: React.ReactNode;
}

export const InputField = forwardRef<
  HTMLInputElement,
  InputFieldProps
>(
  (
    {
      label,
      error,
      rightElement,
      className,
      id,
      ...props
    },
    ref
  ) => {

    const fieldId =
      id ?? label.toLowerCase().replace(/\s/g, "-");

    const errorId = `${fieldId}-error`;

    const hasError = !!error;

    return (
      <div className="flex flex-col gap-1">

        <label
          htmlFor={fieldId}
          className="text-xs font-medium text-stone-400 uppercase tracking-widest"
        >
          {label}
        </label>

        <div className="relative">

          <input
            ref={ref}
            id={fieldId}
            aria-describedby={
              hasError
                ? errorId
                : undefined
            }
            aria-invalid={hasError}
            className={clsx(
              "w-full bg-stone-900 border text-white placeholder-stone-600 rounded-lg px-4 py-3 text-sm font-mono",
              "focus:outline-none focus:ring-2 transition-all duration-200",

              rightElement && "pr-20",

              hasError
                ? "border-red-500 focus:ring-red-500/30"
                : "border-stone-700 focus:ring-yellow-400/30 focus:border-yellow-400/60",

              className
            )}
            {...props}
          />

          {rightElement && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2">
              {rightElement}
            </div>
          )}
        </div>

        {hasError && (
          <p
            id={errorId}
            role="alert"
            className="text-red-400 text-xs mt-0.5 animate-fade-in"
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

InputField.displayName = "InputField";