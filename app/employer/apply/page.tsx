"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ApplyEmployer() {
  const router = useRouter();
  const [form, setForm] = useState({ company: "", email: "", website: "", size: "", usecase: "" });
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className="min-h-screen bg-[#0a0a0f] flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <div className="text-2xl font-black text-white mb-2">
            Proof<span className="text-[#7c5cfc]">Stack</span>
          </div>
          <div className="text-xs font-bold text-[#00e5c0] tracking-widest uppercase mb-3">
            Company Access Request
          </div>
          <h1 className="text-2xl font-black text-white mb-2">Apply for Employer Access</h1>
          <p className="text-[#6b6b80] text-sm">We verify every company before granting access</p>
        </div>

        {submitted ? (
          <div className="bg-[#111118] border border-[#00e5c0]/30 rounded-2xl p-8 text-center">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="text-xl font-black text-white mb-2">Application Submitted!</h2>
            <p className="text-[#6b6b80] text-sm mb-6">
              We'll review your application and send your access code to <span className="text-[#00e5c0]">{form.email}</span> within 24 hours.
            </p>
            <button onClick={() => router.push('/employer')}
              className="bg-[#00e5c0] text-black font-black px-6 py-3 rounded-xl">
              Back to Login →
            </button>
          </div>
        ) : (
          <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-8">
            <div className="flex flex-col gap-4">
              <div>
                <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Company Name</label>
                <input type="text" placeholder="Acme Corp"
                  value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]" />
              </div>
              <div>
                <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Work Email</label>
                <input type="email" placeholder="you@company.com"
                  value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]" />
              </div>
              <div>
                <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Company Website</label>
                <input type="text" placeholder="https://yourcompany.com"
                  value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })}
                  className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]" />
              </div>
              <div>
                <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">Company Size</label>
                <select value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })}
                  className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all">
                  <option value="">Select size</option>
                  <option>1–10 employees</option>
                  <option>11–50 employees</option>
                  <option>51–200 employees</option>
                  <option>200+ employees</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">How will you use ProofStack?</label>
                <textarea placeholder="Describe your hiring needs..."
                  value={form.usecase} onChange={(e) => setForm({ ...form, usecase: e.target.value })}
                  rows={3}
                  className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80] resize-none" />
              </div>
              <button
                onClick={() => setSubmitted(true)}
                disabled={!form.company || !form.email}
                className="w-full bg-[#00e5c0] hover:bg-[#00c9a8] disabled:opacity-40 text-black font-black px-6 py-4 rounded-xl transition-all text-sm mt-2">
                Submit Application →
              </button>
            </div>
            <div className="mt-6 pt-6 border-t border-[#2a2a3a] text-center">
              <span onClick={() => router.push('/employer')}
                className="text-xs text-[#6b6b80] hover:text-white cursor-pointer transition-all">
                ← Back to login
              </span>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}