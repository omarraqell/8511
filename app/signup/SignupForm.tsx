"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  sendEmailVerification,
} from "firebase/auth";
import { auth, googleProvider } from "@/lib/firebase/client";
import { postSession } from "@/lib/auth/postSession";
import GoogleIcon from "@/components/icons/GoogleIcon";
import PasswordStrengthBar from "@/components/auth/PasswordStrengthBar";
import { MIN_ACCEPTABLE_SCORE } from "@/lib/auth/passwordStrength";

export default function SignupForm() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const [pwScore, setPwScore] = useState(0);

  async function signup(formData: FormData) {
    const password = String(formData.get("password"));
    const confirm = String(formData.get("confirm"));
    if (password !== confirm) {
      setError("Passwords don't match.");
      return;
    }
    if (pwScore < MIN_ACCEPTABLE_SCORE) {
      setError("Please choose a stronger password.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const cred = await createUserWithEmailAndPassword(
        auth,
        String(formData.get("email")),
        password
      );
      await updateProfile(cred.user, {
        displayName: String(formData.get("name")),
      });
      await sendEmailVerification(cred.user);
      await postSession(cred.user);
      router.push("/verify-email");
      router.refresh();
    } catch {
      setError("Could not create account (email may already be in use).");
    } finally {
      setBusy(false);
    }
  }

  async function googleSignup() {
    setBusy(true);
    setError("");
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      await postSession(cred.user);
      router.push("/");
      router.refresh();
    } catch {
      setError("Google sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="w-full space-y-6">
      <form action={signup} className="w-full space-y-6">
        <div className="space-y-1.5">
          <label
            className="block font-label text-[10px] tracking-[0.15em] uppercase font-semibold text-[#0A0A0A] mb-1"
            htmlFor="name"
          >
            FULL NAME
          </label>
          <div className="relative">
            <input
              id="name"
              name="name"
              required
              className="w-full bg-[#FAFAFA] border border-[#CCCCCC] px-4 py-3.5 pr-10 text-sm text-[#0A0A0A] placeholder-[#999999] focus:border-[#0A0A0A] focus:outline-none transition-colors rounded-none"
              placeholder="Your Name"
            />
            <span className="material-symbols-outlined absolute right-3.5 top-3.5 text-[#999999] text-[18px]">
              person
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            className="block font-label text-[10px] tracking-[0.15em] uppercase font-semibold text-[#0A0A0A] mb-1"
            htmlFor="email"
          >
            EMAIL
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
        <div className="space-y-1.5">
          <label
            className="block font-label text-[10px] tracking-[0.15em] uppercase font-semibold text-[#0A0A0A] mb-1"
            htmlFor="password"
          >
            PASSWORD
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#FAFAFA] border border-[#CCCCCC] px-4 py-3.5 pr-10 text-sm text-[#0A0A0A] placeholder-[#999999] focus:border-[#0A0A0A] focus:outline-none transition-colors rounded-none"
              placeholder="••••••••"
            />
            <span className="material-symbols-outlined absolute right-3.5 top-3.5 text-[#999999] text-[18px]">
              key
            </span>
          </div>
          <PasswordStrengthBar password={password} onScore={setPwScore} />
        </div>

        <div className="space-y-1.5">
          <label
            className="block font-label text-[10px] tracking-[0.15em] uppercase font-semibold text-[#0A0A0A] mb-1"
            htmlFor="confirm"
          >
            CONFIRM PASSWORD
          </label>
          <div className="relative">
            <input
              id="confirm"
              name="confirm"
              type="password"
              required
              minLength={6}
              className="w-full bg-[#FAFAFA] border border-[#CCCCCC] px-4 py-3.5 pr-10 text-sm text-[#0A0A0A] placeholder-[#999999] focus:border-[#0A0A0A] focus:outline-none transition-colors rounded-none"
              placeholder="••••••••"
            />
            <span className="material-symbols-outlined absolute right-3.5 top-3.5 text-[#999999] text-[18px]">
              lock
            </span>
          </div>
        </div>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-none font-body">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={busy || pwScore < MIN_ACCEPTABLE_SCORE}
          className="w-full bg-[#0A0A0A] hover:bg-[#222222] text-white py-4 font-label text-xs tracking-[0.2em] uppercase font-semibold transition-all duration-200 rounded-none flex items-center justify-center gap-2 mt-4 disabled:opacity-50"
        >
          {busy ? "CREATING..." : "CREATE ACCOUNT"}
          <span className="material-symbols-outlined text-[16px]">
            arrow_right_alt
          </span>
        </button>
      </form>

      {/* Divider */}
      <div className="flex items-center gap-4">
        <div className="flex-1 h-[1px] bg-[#E5E5E5]" />
        <span className="font-label text-[9px] tracking-[0.15em] text-[#999999] uppercase">
          or
        </span>
        <div className="flex-1 h-[1px] bg-[#E5E5E5]" />
      </div>

      {/* Google Button */}
      <button
        onClick={googleSignup}
        disabled={busy}
        className="w-full border border-[#CCCCCC] hover:border-[#0A0A0A] bg-white py-3.5 font-label text-[10px] tracking-[0.15em] uppercase font-semibold text-[#0A0A0A] transition-all duration-200 rounded-none flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <svg className="w-4 h-4" viewBox="0 0 24 24">
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
          />
          <path
            fill="#EA4335"
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
          />
        </svg>
        SIGN UP WITH GOOGLE
      </button>

      {/* Footer link */}
      <div className="flex justify-center pt-2">
        <a
          href="/login"
          className="font-label text-[9px] tracking-[0.15em] text-[#999999] uppercase hover:text-[#0A0A0A] transition-colors font-medium flex items-center gap-1"
        >
          ALREADY HAVE AN ACCOUNT? LOG IN
          <span className="material-symbols-outlined text-[12px]">
            arrow_right_alt
          </span>
        </a>
      </div>
    </div>
  );
}
