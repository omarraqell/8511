"use client";
import { useState } from "react";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase/client";

export default function ForgotPasswordForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  async function send(formData: FormData) {
    setState("sending");
    try {
      await sendPasswordResetEmail(auth, String(formData.get("email")));
    } catch {
      /* don't reveal whether the email exists */
    }
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="w-full bg-[#FAFAFA] border border-[#E5E5E5] p-8 text-center">
        <span className="material-symbols-outlined text-[32px] text-[#0A0A0A] mb-4 block">
          mark_email_read
        </span>
        <p className="font-display text-3xl text-[#0A0A0A] uppercase">
          CHECK YOUR EMAIL.
        </p>
        <p className="mt-3 text-sm text-[#666666]">
          If an account exists for that address, a reset link is on its way.
        </p>
        <a
          href="/login"
          className="mt-6 inline-flex items-center gap-1.5 font-label text-[10px] tracking-[0.15em] text-[#999999] uppercase hover:text-[#0A0A0A] transition-colors font-medium"
        >
          <span className="material-symbols-outlined text-[12px]">
            arrow_back
          </span>
          BACK TO LOG IN
        </a>
      </div>
    );
  }

  return (
    <form action={send} className="w-full space-y-6">
      <div className="space-y-1.5">
        <label
          className="block font-label text-[10px] tracking-[0.15em] uppercase font-semibold text-[#0A0A0A] mb-1"
          htmlFor="email"
        >
          EMAIL ADDRESS
        </label>
        <div className="relative">
          <input
            id="email"
            name="email"
            type="email"
            required
            className="w-full bg-[#FAFAFA] border border-[#CCCCCC] px-4 py-3.5 pr-10 text-sm text-[#0A0A0A] placeholder-[#999999] focus:border-[#0A0A0A] focus:outline-none transition-colors rounded-none font-mono"
            placeholder="you@email.com"
          />
          <span className="material-symbols-outlined absolute right-3.5 top-3.5 text-[#999999] text-[18px]">
            mail
          </span>
        </div>
      </div>

      <button
        type="submit"
        disabled={state === "sending"}
        className="w-full bg-[#0A0A0A] hover:bg-[#222222] text-white py-4 font-label text-xs tracking-[0.2em] uppercase font-semibold transition-all duration-200 rounded-none flex items-center justify-center gap-2 disabled:opacity-50"
      >
        {state === "sending" ? "SENDING..." : "SEND RESET LINK"}
        <span className="material-symbols-outlined text-[16px]">
          arrow_right_alt
        </span>
      </button>

      <div className="flex justify-center pt-2">
        <a
          href="/login"
          className="font-label text-[9px] tracking-[0.15em] text-[#999999] uppercase hover:text-[#0A0A0A] transition-colors font-medium flex items-center gap-1"
        >
          <span className="material-symbols-outlined text-[12px]">
            arrow_back
          </span>
          BACK TO LOG IN
        </a>
      </div>
    </form>
  );
}
