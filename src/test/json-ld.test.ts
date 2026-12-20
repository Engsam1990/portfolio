import { describe, expect, it } from "vitest";
import { serializeJsonLd } from "../lib/json-ld";

describe("serializeJsonLd", () => {
  it("keeps stored closing-script text inside valid JSON data", () => {
    const payload = '</script><script>alert("unsafe")</script>';
    const serialized = serializeJsonLd({ headline: payload });

    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script\\u003e");
    expect(JSON.parse(serialized)).toEqual({ headline: payload });
  });

  it("escapes characters that are unsafe in script text", () => {
    const serialized = serializeJsonLd({ value: "A&B < C > D\u2028E\u2029F" });

    expect(serialized).toContain("\\u0026");
    expect(serialized).toContain("\\u003c");
    expect(serialized).toContain("\\u003e");
    expect(serialized).toContain("\\u2028");
    expect(serialized).toContain("\\u2029");
  });
});