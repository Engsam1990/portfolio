import { describe, expect, it } from "vitest";
import { requireOAuthToken } from "@/lib/mcp/supabase";

describe("requireOAuthToken", () => {
  it("rejects MCP calls without a verified caller token", () => {
    expect(() => requireOAuthToken({ getToken: () => null })).toThrow(
      "supabaseForUser requires a verified OAuth token",
    );
  });

  it("uses the verified caller token for database access", () => {
    expect(requireOAuthToken({ getToken: () => "verified-caller-token" })).toBe(
      "verified-caller-token",
    );
  });
});