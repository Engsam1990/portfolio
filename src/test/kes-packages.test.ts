import { describe, it, expect } from "vitest";
import { KES_PACKAGES, DISCOVERY_CALL } from "../lib/kes-packages";

describe("KES packages", () => {
  it("uses the owner-confirmed fixed prices", () => {
    expect(KES_PACKAGES.find((p) => p.id === "starter")?.priceAmount).toBe(35000);
    expect(KES_PACKAGES.find((p) => p.id === "business")?.priceAmount).toBe(85000);
    expect(KES_PACKAGES.find((p) => p.id === "ecommerce")?.priceAmount).toBe(180000);
  });

  it("formats each price label as KES with thousands separators", () => {
    KES_PACKAGES.forEach((pkg) => {
      expect(pkg.priceLabel).toBe(`KES ${pkg.priceAmount.toLocaleString()}`);
    });
  });

  it("offers a free discovery call", () => {
    expect(DISCOVERY_CALL.title).toMatch(/free discovery call/i);
  });

  it("books packages without a database service id (sent as null)", () => {
    KES_PACKAGES.forEach((p) => expect(p.bookingService.id).toBe(""));
    expect(DISCOVERY_CALL.bookingService.id).toBe("");
  });
});
