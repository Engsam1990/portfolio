import { describe, expect, it } from "vitest";
import redirects from "../lib/blog-redirects.json";
import { canonicalBlogLink, canonicalBlogSlug } from "../lib/blog-redirects";

describe("canonical article redirects", () => {
  it("routes the numbered API security duplicate to its clean article URL", () => {
    expect(canonicalBlogSlug("api-security-preventing-common-vulnerabilities-2"))
      .toBe("api-security-preventing-common-vulnerabilities");
  });
  it("preserves the year in an article URL", () => {
    expect(canonicalBlogSlug("how-much-does-full-stack-web-development-cost-in-2026-2"))
      .toBe("how-much-does-full-stack-web-development-cost-in-2026");
    expect(canonicalBlogSlug("how-much-does-full-stack-web-development-cost-in-2026"))
      .toBe("how-much-does-full-stack-web-development-cost-in-2026");
  });
  it("has no redirect loops or chains", () => {
    for (const [oldSlug, destination] of Object.entries(redirects)) {
      expect(oldSlug).not.toBe(destination);
      expect(Object.keys(redirects)).not.toContain(destination);
    }
  });
  it("retains query parameters and heading anchors", () => {
    expect(canonicalBlogLink("/blog/api-security-preventing-common-vulnerabilities-2/?source=email#authentication"))
      .toBe("https://samuelmuthui.top/blog/api-security-preventing-common-vulnerabilities?source=email#authentication");
  });
  it("does not rewrite another site's article links or unknown longer slugs", () => {
    const external = "https://example.org/blog/api-security-preventing-common-vulnerabilities-2";
    expect(canonicalBlogLink(external)).toBe(external);
    const distinct = "/blog/api-security-preventing-common-vulnerabilities-2-details";
    expect(canonicalBlogLink(distinct)).toBe(distinct);
  });
});