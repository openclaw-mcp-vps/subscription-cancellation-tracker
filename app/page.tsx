export default function Home() {
  const faqs = [
    {
      q: "How does SubTrack detect my subscriptions?",
      a: "We use Plaid to securely connect to your bank and analyze recurring transactions. No credentials are stored — only anonymized transaction patterns."
    },
    {
      q: "Can I really cancel subscriptions with one click?",
      a: "Yes. For supported services we automate the cancellation flow. For others we provide direct cancellation links and step-by-step guides."
    },
    {
      q: "Is my financial data safe?",
      a: "All data is encrypted in transit and at rest. We use read-only bank access and never store your full account numbers."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Subscription Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Paying for Subscriptions{" "}
          <span className="text-[#58a6ff]">You Forgot About</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          SubTrack connects to your bank to automatically surface every recurring charge — then helps you cancel the ones you don't need in seconds.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold text-base hover:bg-[#79b8ff] transition-colors"
        >
          Start Saving — $5/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">Cancel anytime. No hidden fees.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Plan</p>
          <div className="flex items-end justify-center gap-1 mb-1">
            <span className="text-5xl font-bold text-white">$5</span>
            <span className="text-[#8b949e] mb-2">/mo</span>
          </div>
          <p className="text-sm text-[#6e7681] mb-6">Everything you need to take control of your subscriptions.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Automatic subscription detection via Plaid",
              "One-click cancellation for 500+ services",
              "Spending alerts & monthly reports",
              "Supports multiple bank accounts",
              "Priority email support"
            ].map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm">
                <span className="text-[#58a6ff] mt-0.5">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-semibold hover:bg-[#79b8ff] transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl p-6 bg-[#161b22]">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center pb-10 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} SubTrack. All rights reserved.
      </footer>
    </main>
  );
}
