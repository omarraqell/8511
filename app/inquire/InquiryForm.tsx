"use client";
import { useState } from "react";
import { submitInquiry } from "@/app/actions/inquiry";

const inputCls =
  "w-full bg-transparent border-b border-[#0A0A0A]/20 py-3 text-base text-[#0A0A0A] placeholder:text-[#0A0A0A]/30 focus:border-primary outline-none transition-colors rounded-none font-body";
const labelCls = "block font-label text-[10px] tracking-[0.2em] text-[#0A0A0A]/60 uppercase mb-1";

export default function InquiryForm() {
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function action(formData: FormData) {
    setState("sending");
    setError("");
    const r = await submitInquiry({
      itemName: String(formData.get("itemName") ?? ""),
      category: String(formData.get("category") ?? "other"),
      sizeEu: String(formData.get("sizeEu") ?? "") || undefined,
      budget: String(formData.get("budget") ?? "") || undefined,
      notes: String(formData.get("notes") ?? "") || undefined,
      contactName: String(formData.get("contactName") ?? ""),
      contactEmail: String(formData.get("contactEmail") ?? ""),
      contactPhone: String(formData.get("contactPhone") ?? "") || undefined,
    });
    if (r.ok) setState("done");
    else { setState("error"); setError(r.error); }
  }

  if (state === "done") {
    return (
      <div className="border border-[#0A0A0A]/10 bg-white p-12 text-center flex flex-col items-center">
        <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
          <span className="material-symbols-outlined text-2xl">check</span>
        </div>
        <p className="font-headline text-3xl uppercase tracking-tight text-[#0A0A0A] mb-4">Request Received</p>
        <p className="text-base text-[#0A0A0A]/70 font-body leading-relaxed max-w-sm">
          Thank you. Our concierge team is reviewing your request and will be in touch shortly.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="grid gap-8">
      <div>
        <label className={labelCls} htmlFor="itemName">WHAT ARE YOU LOOKING FOR? *</label>
        <input id="itemName" name="itemName" required placeholder="e.g. Travis Scott AJ1 Mocha" className={inputCls} />
      </div>
      
      <div className="grid sm:grid-cols-3 gap-8">
        <div>
          <label className={labelCls} htmlFor="category">CATEGORY</label>
          <select id="category" name="category" className={inputCls} defaultValue="shoe">
            <option value="shoe">Shoe</option>
            <option value="hoodie">Hoodie</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="sizeEu">SIZE (EU)</label>
          <input id="sizeEu" name="sizeEu" placeholder="e.g. 43" className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="budget">BUDGET</label>
          <input id="budget" name="budget" type="number" step="0.01" placeholder="Optional" className={inputCls} />
        </div>
      </div>

      <div>
        <label className={labelCls} htmlFor="notes">ADDITIONAL NOTES</label>
        <textarea id="notes" name="notes" rows={2} placeholder="Any specific condition requirements, original box needs, etc." className={inputCls} />
      </div>

      <div className="grid sm:grid-cols-3 gap-8 pt-4">
        <div>
          <label className={labelCls} htmlFor="contactName">YOUR NAME *</label>
          <input id="contactName" name="contactName" required className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="contactEmail">EMAIL ADDRESS *</label>
          <input id="contactEmail" name="contactEmail" type="email" required className={inputCls} />
        </div>
        <div>
          <label className={labelCls} htmlFor="contactPhone">PHONE NUMBER</label>
          <input id="contactPhone" name="contactPhone" className={inputCls} />
        </div>
      </div>

      {state === "error" && <p className="text-sm text-red-600 font-body mt-2">{error || "Something went wrong. Please try again."}</p>}
      
      <button
        type="submit"
        disabled={state === "sending"}
        className="mt-6 justify-self-start group relative overflow-hidden bg-[#0A0A0A] text-[#F7F7F4] font-label tracking-[0.2em] uppercase text-xs px-12 py-5 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span className="relative z-10 group-hover:text-[#0A0A0A] transition-colors duration-300">{state === "sending" ? "SENDING…" : "SUBMIT REQUEST"}</span>
        <div className="absolute inset-0 bg-primary transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out z-0" />
      </button>
    </form>
  );
}
