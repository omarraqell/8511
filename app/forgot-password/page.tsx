import ForgotPasswordForm from "./ForgotPasswordForm";
import Link from "next/link";

export const metadata = {
  title: "Reset Password | Eighty Five Eleven",
  description: "Reset your Eighty Five Eleven account password.",
};

export default function ForgotPassword() {
  return (
    <div
      className="min-h-screen overflow-y-auto bg-[#F9F9F9] flex flex-col justify-center items-center px-4 sm:px-6 py-20 sm:py-12 relative"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(0, 0, 0, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.03) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    >
      {/* Back to Store — top left */}
      <Link
        href="/"
        className="absolute top-5 left-4 sm:top-6 sm:left-8 font-label text-[10px] tracking-[0.15em] text-[#999999] uppercase flex items-center gap-1.5 font-medium hover:text-[#0A0A0A] transition-colors"
      >
        <span className="material-symbols-outlined text-[14px]">
          arrow_back
        </span>
        BACK TO STORE
      </Link>

      <div
        className="w-full max-w-[480px] bg-white border border-[#E5E5E5] p-6 sm:p-10 md:p-14 shadow-sm relative flex flex-col items-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0, 0, 0, 0.02) 1px, transparent 1px)",
          backgroundSize: "100% 6px",
        }}
      >
        <span className="font-label text-[10px] tracking-[0.25em] text-[#0A0A0A] font-semibold uppercase mb-8">
          EIGHTY FIVE ELEVEN
        </span>

        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-normal text-center leading-[0.9] text-[#0A0A0A] mb-8 sm:mb-12 flex flex-col">
          <span>RESET</span>
          <span>PASSWORD.</span>
        </h1>

        <ForgotPasswordForm />
      </div>
    </div>
  );
}
