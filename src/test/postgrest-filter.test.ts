import { describe, expect, it } from "vitest";
import { quotePostgrestFilterValue } from "../lib/mcp/postgrest-filter";

describe("quotePostgrestFilterValue", () => {
  it("keeps filter delimiters inside a quoted value", () => {
    expect(quotePostgrestFilterValue("name,role.eq.admin"))
      .toBe('"name,role.eq.admin"');
  });

  it("escapes quotes and backslashes inside values", () => {
    expect(quotePostgrestFilterValue('name"\\admin'))
      .toBe('"name\\"\\\\admin"');
  });
});