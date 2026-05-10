import { PaymentForm } from "@/components/payment/PaymentForm";
import { TransactionHistory } from "@/components/transaction/TransactionHistory";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0c0c0e] px-4 py-10 md:py-16">
      {/* Background grain texture */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-5xl mx-auto">
        {/* Header */}
        <header className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 bg-yellow-400/10 border border-yellow-400/20 rounded-full px-4 py-1.5 mb-5">
            <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
            <span className="text-yellow-400 text-xs font-mono uppercase tracking-widest">Secure Gateway</span>
          </div>
          <h1 className="text-white text-5xl md:text-7xl font-display tracking-widest">
            PAY<span className="text-yellow-400">GATE</span>
          </h1>
          <p className="text-stone-500 text-sm mt-2 font-mono">
            Simulated payment gateway · Demo purposes only
          </p>
        </header>

        {/* Payment Form */}
        <section aria-labelledby="payment-section">
          <h2 id="payment-section" className="sr-only">Payment Form</h2>
          <PaymentForm />
        </section>

        {/* Transaction History */}
        <section aria-labelledby="history-heading" className="mt-16">
          <div className="flex items-center gap-4 mb-6">
            <h2
              id="history-heading"
              className="text-white text-2xl font-display tracking-widest"
            >
              TRANSACTION HISTORY
            </h2>
            <div className="flex-1 h-px bg-stone-800" />
          </div>
          <TransactionHistory />
        </section>

        <footer className="mt-16 text-center text-stone-700 text-xs font-mono">
          Built with Next.js · TypeScript · Redux Toolkit · Tailwind CSS
        </footer>
      </div>
    </main>
  );
}
