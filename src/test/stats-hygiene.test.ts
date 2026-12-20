import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";
import { join } from "path";

const read = (p: string) => readFileSync(join(__dirname, "..", p), "utf8");

// Owner-confirmed personal stats (26 Oct 2026): 7+ years, 15+ projects, 4 companies.
describe("portfolio claims hygiene", () => {
  it("hero shows only owner-confirmed personal stats", () => {
    const hero = read("components/Hero.tsx");
    expect(hero).not.toMatch(/50K\+|Property Listings|5K\+|Users Served|50,000\+ users/);
  });

  it("about pages do not claim 50,000 users or thousands of transactions", () => {
    expect(read("components/About.tsx")).not.toMatch(/50,000 users|thousands of transactions/);
    expect(read("pages/About.tsx")).not.toMatch(/50,000\+ users|thousands of transactions/);
  });

  it("experience summary matches the confirmed stats and drops borrowed user counts", () => {
    const exp = read("components/Experience.tsx");
    expect(exp).toContain('"15+"');
    expect(exp).toContain('"4"');
    expect(exp).toContain('"7+"');
    expect(exp).not.toContain('"50K+"');
  });

  it("publishes no fabricated testimonials (no stock photos, no hardcoded fallback quotes)", () => {
    const t = read("components/Testimonials.tsx");
    expect(t).not.toMatch(/unsplash/i);
    expect(t).not.toMatch(/fallbackTestimonials/);
  });

  it("keeps one consistent Origin Homes case study (matches the database metrics)", () => {
    const cs = read("pages/CaseStudy.tsx");
    expect(cs).not.toContain('"2K+"');
    expect(cs).not.toContain("15K+");
    expect(cs).toContain('"500+"');
  });
});
