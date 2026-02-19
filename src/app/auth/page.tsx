"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useJobStore } from "../../features/jobs/store/useJobStore";

const roles = [
  { value: "Helper", label: "Helper" },
  { value: "Shopkeeper", label: "Shopkeeper" },
] as const;

export default function AuthPage() {
  const router = useRouter();
  const { setAuthenticated, setRole } = useJobStore();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [phone, setPhone] = useState("");
  const [role, setRoleValue] = useState<"Helper" | "Shopkeeper">("Helper");

  const canContinue = phone.trim().length >= 10;

  const handleContinue = () => {
    if (!canContinue) return;
    setRole(role);
    setAuthenticated(true);
    router.push("/");
  };

  return (
    <div className="flex flex-col gap-6">
      <header className="rounded-[28px] border border-white/80 bg-gradient-to-br from-white via-white/90 to-amber-50/70 p-6 shadow-[0_18px_40px_rgba(17,24,39,0.08)] backdrop-blur">
        <p className="text-xs uppercase tracking-[0.35em] text-neutral-500">
          {mode === "login" ? "Login" : "Sign up"}
        </p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-neutral-900">
          {mode === "login"
            ? "Welcome back"
            : "Create your KhojKaam profile"}
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          {mode === "login"
            ? "Use your phone number to continue."
            : "Choose a role so we can personalize your matches."}
        </p>
      </header>

      <section className="rounded-3xl border border-neutral-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2 rounded-full border border-neutral-200 bg-neutral-50 p-1 text-xs font-semibold">
          <button
            type="button"
            className={`flex-1 rounded-full px-4 py-2 ${
              mode === "login"
                ? "bg-neutral-900 text-white"
                : "text-neutral-600"
            }`}
            onClick={() => setMode("login")}
          >
            Login
          </button>
          <button
            type="button"
            className={`flex-1 rounded-full px-4 py-2 ${
              mode === "signup"
                ? "bg-neutral-900 text-white"
                : "text-neutral-600"
            }`}
            onClick={() => setMode("signup")}
          >
            Sign up
          </button>
        </div>

        <div className="mt-5 flex flex-col gap-4">
          <label className="flex flex-col gap-2 text-sm font-semibold text-neutral-700">
            Phone number
            <input
              type="tel"
              inputMode="numeric"
              placeholder="Enter your 10-digit number"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              className="w-full rounded-2xl border border-neutral-200 bg-neutral-50 px-4 py-3 text-sm focus:border-neutral-400 focus:outline-none"
            />
          </label>

          <div className="flex flex-col gap-3 text-sm font-semibold text-neutral-700">
            Choose role
            <div className="grid gap-3">
              {roles.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() =>
                    setRoleValue(option.value as "Helper" | "Shopkeeper")
                  }
                  className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition ${
                    role === option.value
                      ? "border-neutral-900 bg-neutral-900 text-white shadow-sm"
                      : "border-neutral-200 bg-white text-neutral-700"
                  }`}
                >
                  <span>{option.label}</span>
                  <span className="text-xs">
                    {option.value === "Helper"
                      ? "Find nearby jobs"
                      : "Hire trusted helpers"}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="cta-button w-full"
            onClick={handleContinue}
            disabled={!canContinue}
          >
            Continue
          </button>
        </div>
      </section>
    </div>
  );
}
