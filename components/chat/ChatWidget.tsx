"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import ChatPanel from "./ChatPanel";

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  // Hide widget on the dedicated /chat page (we ARE the chat there).
  if (pathname?.startsWith("/chat")) return null;
  return (
    <>
      <button
        onClick={() => setOpen(o => !o)}
        className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-accent text-ink font-bold rounded-full px-5 sm:px-6 py-3 sm:py-3.5 shadow-xl z-40 font-label text-[11px] tracking-wider2 hover:bg-ink hover:text-paper transition-colors flex items-center gap-2"
      >
        {open ? (
          <>CLOSE ✕</>
        ) : (
          <>
            <span className="w-1.5 h-1.5 rounded-full bg-ink group-hover:bg-paper transition-colors animate-pulse" />
            ASK 8511
          </>
        )}
      </button>
      {open && (
        <div className="fixed inset-x-3 bottom-20 sm:inset-x-auto sm:bottom-24 sm:right-6 sm:w-[400px] max-w-[calc(100vw-1.5rem)] sm:max-w-[92vw] bg-paper border border-ink/20 shadow-2xl overflow-hidden z-40">
          <ChatPanel compact />
        </div>
      )}
    </>
  );
}
