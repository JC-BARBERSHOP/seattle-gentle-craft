import { useEffect, useState } from "react";
import { is2027PricingActive, PRICING_2027_START_UTC } from "@/data/pricing2027";

export function use2027PricingActive() {
  const [now, setNow] = useState(() => Date.now());
  const active = is2027PricingActive(new Date(now));

  useEffect(() => {
    if (active) return;
    const refresh = () => setNow(Date.now());
    // Browser timers are limited to a signed 32-bit delay; rearm for distant dates.
    const delay = Math.min(Math.max(PRICING_2027_START_UTC - Date.now(), 0), 2_147_483_647);
    const timer = window.setTimeout(refresh, delay);
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [active, now]);

  return active;
}