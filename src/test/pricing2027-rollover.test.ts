import { act, createElement } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { use2027PricingActive } from "@/hooks/use-pricing2027";

Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });

afterEach(() => vi.useRealTimers());

function renderPricingHook() {
  let current = false;
  const root = createRoot(document.createElement("div"));
  function Probe() {
    current = use2027PricingActive();
    return null;
  }
  act(() => root.render(createElement(Probe)));
  return {
    result: { get current() { return current; } },
    unmount: () => act(() => root.unmount()),
  };
}

describe("mounted menu rollover", () => {
  it("activates at January 1 Seattle midnight without reloading", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2027-01-01T07:59:59.000Z"));
    const { result, unmount } = renderPricingHook();
    expect(result.current).toBe(false);
    act(() => vi.advanceTimersByTime(1000));
    expect(result.current).toBe(true);
    unmount();
  });

  it("keeps November 29 on current prices across the browser timer limit", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-11-29T20:22:00.000Z"));
    const { result, unmount } = renderPricingHook();
    expect(result.current).toBe(false);
    act(() => vi.advanceTimersByTime(2_147_483_647));
    expect(result.current).toBe(false);
    act(() => vi.advanceTimersByTime(Date.parse("2027-01-01T08:00:00.000Z") - Date.now()));
    expect(result.current).toBe(true);
    unmount();
  });
});