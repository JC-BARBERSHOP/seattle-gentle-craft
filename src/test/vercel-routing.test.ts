import { describe, expect, it } from "vitest";
import config from "../../vercel.json";

describe("Vercel production routing", () => {
  it("rewrites direct pricing requests to the SPA entry point", () => {
    const rewrite = config.rewrites.find(({ source }) =>
      new RegExp(`^${source}$`).test("/2027-pricing"),
    );
    expect(rewrite?.destination).toBe("/index.html");
  });

  it("preserves the permanent Square booking redirect", () => {
    expect(config.redirects.find(({ source }) => source === "/book")).toEqual({
      source: "/book",
      destination: "https://jc-barbershop-107540.square.site",
      permanent: true,
    });
  });
});