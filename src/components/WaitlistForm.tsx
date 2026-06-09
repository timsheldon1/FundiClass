"use client";

import { useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

const COUNTIES = [
  "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret",
  "Thika", "Machakos", "Kitale", "Meru", "Nyeri", "Other",
];

const inputClass =
  "w-full bg-white border-2 border-transparent rounded-2xl px-4 py-3 text-sm text-zinc-800 placeholder-zinc-400 outline-none transition-[border-color,box-shadow] duration-150 focus:border-orange-400 focus:ring-4 focus:ring-orange-100";

const selectClass =
  "w-full bg-white border-2 border-transparent rounded-2xl px-4 py-3 text-sm text-zinc-800 outline-none transition-[border-color,box-shadow] duration-150 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 appearance-none cursor-pointer";

export default function WaitlistForm() {
  const [state, setState] = useState<FormState>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("loading");
    setError("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value.trim(),
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value.trim(),
      county: (form.elements.namedItem("county") as HTMLSelectElement).value,
      interest: (form.elements.namedItem("interest") as HTMLSelectElement).value,
    };

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Something went wrong. Try again.");
      }

      setState("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error. Try again.");
      setState("error");
    }
  }

  if (state === "success") {
    return (
      <div className="clay-green bg-green-100 rounded-3xl p-10 text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="font-black text-xl mb-2 text-green-900">
          Umefanikiwa! You&apos;re on the list.
        </h3>
        <p className="text-green-800 text-sm font-medium">
          We&apos;ll WhatsApp you when FundiClass goes live. Early members get
          the first course free.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="clay bg-white rounded-3xl p-6 sm:p-8 text-left space-y-4"
    >
      <div>
        <label htmlFor="name" className="block text-sm font-black text-zinc-700 mb-1.5">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="e.g. Kamau Njoroge"
          className={inputClass}
          style={{ boxShadow: "inset 0 2px 6px rgba(0,0,0,0.06)" }}
        />
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-black text-zinc-700 mb-1.5">
          Phone Number (Safaricom)
        </label>
        <div className="flex gap-2">
          <span
            className="flex items-center px-4 bg-orange-100 border-2 border-transparent rounded-2xl text-sm font-black text-orange-700 select-none"
            style={{ boxShadow: "inset 0 2px 6px rgba(0,0,0,0.06)" }}
          >
            +254
          </span>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="7XX XXX XXX"
            pattern="[0-9]{9}"
            maxLength={9}
            className={`${inputClass} flex-1`}
            style={{ boxShadow: "inset 0 2px 6px rgba(0,0,0,0.06)" }}
          />
        </div>
      </div>

      <div>
        <label htmlFor="county" className="block text-sm font-black text-zinc-700 mb-1.5">
          County / Town
        </label>
        <select
          id="county"
          name="county"
          required
          defaultValue=""
          className={selectClass}
          style={{ boxShadow: "inset 0 2px 6px rgba(0,0,0,0.06)" }}
        >
          <option value="" disabled>Select your county…</option>
          {COUNTIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="interest" className="block text-sm font-black text-zinc-700 mb-1.5">
          Most Interested In
        </label>
        <select
          id="interest"
          name="interest"
          required
          defaultValue=""
          className={selectClass}
          style={{ boxShadow: "inset 0 2px 6px rgba(0,0,0,0.06)" }}
        >
          <option value="" disabled>Pick a skill track…</option>
          <option value="smartphone-repair">📱 Smartphone &amp; Tablet Repair</option>
          <option value="solar-installation">☀️ Solar Panel Installation</option>
          <option value="motorcycle-ev">🏍️ Motorcycle &amp; EV Mechanics</option>
          <option value="hydroponics">🌱 Hydroponic &amp; Greenhouse Farming</option>
          <option value="poultry">🐔 Automated Poultry Farming</option>
          <option value="sourcing">🛒 Sourcing from Kamukunji/Gikomba</option>
          <option value="mpesa-ledger">📊 M-Pesa Business Ledger</option>
          <option value="digital-marketing">📣 Local Digital Marketing</option>
        </select>
      </div>

      {state === "error" && (
        <p className="text-sm font-bold text-red-700 bg-red-100 rounded-2xl px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={state === "loading"}
        className="btn clay-orange relative w-full bg-orange-500 hover:bg-orange-400 disabled:bg-orange-300 disabled:cursor-not-allowed text-white font-black py-3.5 rounded-2xl text-sm overflow-hidden"
      >
        <span
          style={{
            filter: state === "loading" ? "blur(4px)" : "none",
            opacity: state === "loading" ? 0.4 : 1,
            transition: "filter 150ms ease-out, opacity 150ms ease-out",
            display: "inline-block",
          }}
        >
          Jiunge Sasa — Join Now
        </span>
        {state === "loading" && (
          <span
            className="absolute inset-0 flex items-center justify-center text-sm font-black"
            aria-live="polite"
          >
            Sending…
          </span>
        )}
      </button>

      <p className="text-xs text-zinc-400 text-center font-medium">
        No spam. We&apos;ll only contact you about FundiClass launch updates.
      </p>
    </form>
  );
}
