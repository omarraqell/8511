"use client";

import { useState, useEffect } from "react";

/** Countdown timer that always targets the next upcoming Friday at midnight (local time). */
export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  useEffect(() => {
    function getNextFriday() {
      const now = new Date();
      const day = now.getDay(); // 0=Sun … 5=Fri
      const daysUntilFriday = (5 - day + 7) % 7 || 7; // next Friday
      const target = new Date(now);
      target.setDate(now.getDate() + daysUntilFriday);
      target.setHours(0, 0, 0, 0);
      return target;
    }

    function tick() {
      const diff = Math.max(0, getNextFriday().getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86_400_000),
        hours: Math.floor((diff % 86_400_000) / 3_600_000),
        mins: Math.floor((diff % 3_600_000) / 60_000),
        secs: Math.floor((diff % 60_000) / 1_000),
      });
    }

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "DAYS", value: timeLeft.days },
    { label: "HRS", value: timeLeft.hours },
    { label: "MIN", value: timeLeft.mins },
    { label: "SEC", value: timeLeft.secs },
  ];

  return (
    <div className="flex gap-3 sm:gap-4">
      {units.map((u) => (
        <div
          key={u.label}
          className="flex flex-col items-center justify-center w-[56px] h-[64px] sm:w-[68px] sm:h-[76px] bg-on-surface rounded-lg"
        >
          <span className="font-headline text-2xl sm:text-3xl text-primary leading-none">
            {String(u.value).padStart(2, "0")}
          </span>
          <span className="font-label text-[9px] tracking-[0.15em] text-white/50 mt-1">
            {u.label}
          </span>
        </div>
      ))}
    </div>
  );
}
