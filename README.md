# PayGate — Payment Gateway UI

A production-grade, fully simulated payment gateway UI built with Next.js 14 (App Router), TypeScript, Redux Toolkit, React Hook Form, and Tailwind CSS — no third-party payment SDKs.

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm / yarn / pnpm

### Install & Run
```bash
git clone <your-repo-url>
cd payment-gateway
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm start
```

---

## Folder Structure

```
payment-gateway/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── pay/
│   │   │       └── route.ts         # Mock payment gateway API
│   │   ├── globals.css              # Global styles + Google Fonts
│   │   ├── layout.tsx               # Root layout — wraps app in ReduxProvider
│   │   └── page.tsx                 # Home page
│   │
│   ├── components/
│   │   ├── card/
│   │   │   ├── CardBadge.tsx        # Visa / Mastercard / Amex SVG badge
│   │   │   └── CardPreview.tsx      # Live animated card (updates as you type)
│   │   ├── payment/
│   │   │   ├── CardInput.tsx        # All form fields wired to React Hook Form
│   │   │   ├── PaymentForm.tsx      # Form orchestrator — layout + submit logic
│   │   │   └── StatusScreen.tsx     # Processing / Success / Failed / Timeout UI
│   │   ├── transaction/
│   │   │   └── TransactionHistory.tsx  # Clickable history list + detail panel
│   │   └── ui/
│   │       └── InputField.tsx       # Accessible reusable input with error display
│   │
│   ├── hooks/
│   │   ├── usePayment.ts            # Payment lifecycle (dispatches to Redux)
│   │
│   ├── store/
│   │   ├── hooks.ts                 # Typed useAppDispatch / useAppSelector
│   │   ├── paymentSlice.ts          # RTK slice — state + all reducers
│   │   ├── ReduxProvider.tsx        # "use client" wrapper for <Provider>
│   │   └── store.ts                 # configureStore — RootState + AppDispatch types
│   │
│   ├── types/
│   │   └── index.ts                 # All TypeScript interfaces and types
│   │
│   └── utils/
│       ├── cardUtils.ts             # Card type detection, number formatting, masking
│       ├── formatters.ts            # Currency (Intl), date, ID truncation
│       ├── paymentApi.ts            # fetch wrapper with AbortController timeout
│       ├── storage.ts               # localStorage helpers for transaction history
│       └── validation.ts            # Per-field validator functions
│
├── next.config.js
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## Features Implemented

| Feature | Status |
|---|---|
| Real-time per-field validation |
| Card auto-formatting (4-digit groups) | 
| Visa / Mastercard / Amex detection | 
| Expiry past-date rejection | 
| CVV 3 or 4 digits (Amex) |
| INR / USD currency selector | 
| Live card preview | 
| Idle / Processing / Success / Failed / Timeout states | 
| Mock API: 60% success, 25% fail, 15% timeout | 
| AbortController 6s timeout | 
| Retry up to 3 attempts, same transaction ID | 
| Transaction history with localStorage persistence | 
| Idempotency via crypto.randomUUID() | 
| Redux global state | 
| TypeScript — no `any` |
| Responsive: 375px mobile → 1280px desktop | 
| Accessible: labels, aria-describedby, focus management | 
| Submit button disabled while processing | 

---

## What I'd Improve Given More Time

1. **3DS / OTP simulation** — add a second-factor step between processing and success
2. **Receipt download** — generate a PDF receipt on success
3. **Dark/light theme toggle**

---

## Test Card Numbers

| Card Type | Number | CVV | Expiry |
|---|---|---|---|
| Visa | 4242 4242 4242 4242 | 123 | Any future |
| Mastercard | 5555 5555 5555 4444 | 123 | Any future |
| Amex | 3782 822463 10005 | 1234 | Any future |

> Outcomes are randomised server-side. Retry to test different paths.
