import { describe, expect, it } from "vitest";
import config from "../../vercel.json";

describe("Vercel production routing", () => {
  it("rewrites direct pricing requests to the SPA entry point", () => {
    const rewrite = config.rewrites.find(({ source }) =>
      new RegExp(`^${source}$`).test("/2027-pricing"),
    );
    expect(rewrite?.destination).toBe("/index.html");
  });

  it("serves the same-domain booking page without a Square redirect", () => {
    expect(config.redirects).toEqual([]);
    const rewrite = config.rewrites.find(({ source }) =>
      new RegExp(`^${source}$`).test("/book"),
    );
    expect(rewrite?.destination).toBe("/index.html");
  });
});