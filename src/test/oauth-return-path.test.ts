import { describe, expect, it } from "vitest";
import { oauthReturnPath } from "@/lib/oauth-return-path";

describe("oauthReturnPath", () => {
  it("preserves a local path, query, and fragment", () => {
    expect(oauthReturnPath("/.lovable/oauth/consent?authorization_id=abc#approve"))
      .toBe("/.lovable/oauth/consent?authorization_id=abc#approve");
  });

  it("rejects external network paths", () => {
    expect(oauthReturnPath("//outside.example/path")).toBe("/");
    expect(oauthReturnPath("/\\outside.example/path")).toBe("/");
  });

  it("rejects control characters and non-path values", () => {
    expect(oauthReturnPath("/admin\nlogin")).toBe("/");
    expect(oauthReturnPath("https://outside.example/path")).toBe("/");
    expect(oauthReturnPath(null)).toBe("/");
  });
});