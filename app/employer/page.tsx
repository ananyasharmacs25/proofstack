"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

const VERIFIED_EMPLOYERS = [
  { email: "ananya.sharma_cs25@gla.ac.in", company: "GLA University", code: "GLA2024" },
  { email: "test@company.com", company: "Test Corp", code: "TEST123" },
];

export default function EmployerLogin() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", company: "", code: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleLogin() {
    setLoading(true);
    setError("");

    const match = VERIFIED_EMPLOYERS.find(
      (e) =>
        e.email.toLowerCase() === form.email.toLowerCase() &&
        e.code === form.code
    );

    setTimeout(() => {
      if (match) {
        localStorage.setItem("employer", JSON.stringify(match));
        router.push("/employer/dashboard");
      } else {
        setError("Email or company code is incorrect.");
      }
      setLoading(false);
    }, 1000);
  }

  return (
    <main className="min-h-screen bg-[#0a0a0f] flex items-center justify-center">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-2xl font-black text-white mb-2">
            Proof<span className="text-[#7c5cfc]">Stack</span>
          </div>
          <div className="text-xs font-bold text-[#00e5c0] tracking-widest uppercase mb-3">
            Employer Portal
          </div>
          <h1 className="text-2xl font-black text-white mb-2">
            Verify your company
          </h1>
          <p className="text-[#6b6b80] text-sm">
            Use your registered company email and access code
          </p>
        </div>

        {/* Form */}
        <div className="bg-[#111118] border border-[#2a2a3a] rounded-2xl p-8">
          <div className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">
                Work Email
              </label>
              <input
                type="email"
                placeholder="you@company.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">
                Company Name
              </label>
              <input
                type="text"
                placeholder="Acme Corp"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-[#6b6b80] uppercase tracking-wider mb-2 block">
                Company Access Code
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                className="w-full bg-[#1a1a24] border border-[#2a2a3a] rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#00e5c0] transition-all placeholder:text-[#6b6b80]"
              />
            </div>

            {error && (
              <div className="text-xs text-red-400 font-semibold bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-3">
                ✕ {error}
              </div>
            )}

            <button
              onClick={handleLogin}
              disabled={loading || !form.email || !form.code}
              className="w-full bg-[#00e5c0] hover:bg-[#00c9a8] disabled:opacity-40 text-[#0a0a0f] font-black px-6 py-3.5 rounded-xl transition-all text-sm mt-2"
            >
              {loading ? "Verifying..." : "Access Employer Portal →"}
            </button>
          </div>

          <div className="mt-6 pt-6 border-t border-[#2a2a3a] text-center">
            <p className="text-xs text-[#6b6b80]">
              Not registered?{" "}
              <span onClick={() => router.push('/employer/apply')}
                className="text-[#00e5c0] cursor-pointer hover:underline">
                Apply for company access
              </span>
            </p>
          </div>
        </div>

        <div className="text-center mt-4">
          <span
            onClick={() => router.push("/")}
            className="text-xs text-[#6b6b80] hover:text-white cursor-pointer transition-all"
          >
            ← Back to home
          </span>
        </div>
      </div>
    </main>
  );
}