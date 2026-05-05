export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          For Technical Recruiters
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Verify Technical Skills from{" "}
          <span className="text-[#58a6ff]">Candidate Portfolios</span>
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Analyze GitHub repositories, detect copy-pasted code, and confirm real contributions — so you hire developers who actually built what they claim.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Verifying — $19/mo
        </a>
        <ul className="mt-8 flex flex-col sm:flex-row justify-center gap-4 text-sm text-[#8b949e]">
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> GitHub repo analysis</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Plagiarism detection</li>
          <li className="flex items-center gap-2"><span className="text-[#58a6ff]">✓</span> Contribution verification</li>
        </ul>
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">/month · cancel anytime</p>
          <ul className="text-left space-y-3 mb-8 text-sm text-[#c9d1d9]">
            <li className="flex gap-2"><span className="text-[#58a6ff]">✓</span> Unlimited candidate analyses</li>
            <li className="flex gap-2"><span className="text-[#58a6ff]">✓</span> GitHub commit & diff inspection</li>
            <li className="flex gap-2"><span className="text-[#58a6ff]">✓</span> Copy-paste plagiarism detection</li>
            <li className="flex gap-2"><span className="text-[#58a6ff]">✓</span> Skill confidence scoring</li>
            <li className="flex gap-2"><span className="text-[#58a6ff]">✓</span> Shareable PDF reports</li>
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the plagiarism detection work?</h3>
            <p className="text-[#8b949e] text-sm">We compare candidate code against public repositories using similarity algorithms. If a repo's code closely matches existing open-source projects without attribution, it's flagged with a confidence score.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Do candidates know they're being analyzed?</h3>
            <p className="text-[#8b949e] text-sm">We only analyze public GitHub repositories — the same data anyone can view. No private access or candidate notification is required.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Cancel anytime from your billing portal with no penalties. You keep access until the end of your billing period.</p>
          </div>
        </div>
      </section>

      <footer className="text-center text-[#484f58] text-xs pt-8 border-t border-[#21262d]">
        © {new Date().getFullYear()} Candidate Skill Verifier. All rights reserved.
      </footer>
    </main>
  );
}
