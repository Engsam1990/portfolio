import { describe, expect, it } from "vitest";
import { extractHeadings, slugifyHeading, estimateReadTime } from "@/lib/blog-toc";

describe("extractHeadings", () => {
  it("extracts level-2 and level-3 headings with ids", () => {
    const md = `# Title\n\n## Prerequisites\n\n### B-Tree Indexes\n\n## Conclusion\n`;
    expect(extractHeadings(md)).toEqual([
      { id: "prerequisites", text: "Prerequisites", depth: 2 },
      { id: "b-tree-indexes", text: "B-Tree Indexes", depth: 3 },
      { id: "conclusion", text: "Conclusion", depth: 2 },
    ]);
  });

  it("ignores # lines inside fenced code blocks", () => {
    const md = [
      "## Real Heading",
      "",
      "```bash",
      "# this is a shell comment, not a heading",
      "```",
    ].join("\n");
    const items = extractHeadings(md);
    expect(items).toHaveLength(1);
    expect(items[0].text).toBe("Real Heading");
  });

  it("deduplicates repeated heading texts", () => {
    const md = "## Setup\n\n## Setup\n\n## Setup\n";
    const ids = extractHeadings(md).map((h) => h.id);
    expect(ids).toEqual(["setup", "setup-2", "setup-3"]);
  });

  it("strips inline markdown from heading text", () => {
    const md = "## Why **PostgreSQL** beats `MySQL` for [joins](https://example.com)\n";
    const items = extractHeadings(md);
    expect(items[0].text).toBe("Why PostgreSQL beats MySQL for joins");
    expect(items[0].id).toBe("why-postgresql-beats-mysql-for-joins");
  });

  it("returns empty for empty content", () => {
    expect(extractHeadings("")).toEqual([]);
  });
});

describe("slugifyHeading", () => {
  it("produces url-safe ids", () => {
    expect(slugifyHeading("API Security: Best Practices!")).toBe("api-security-best-practices");
    expect(slugifyHeading("")).toBe("section");
  });
});

describe("estimateReadTime", () => {
  it("computes minutes at 200 wpm with a 1-minute floor", () => {
    expect(estimateReadTime("word ".repeat(400).trim())).toBe("2 min read");
    expect(estimateReadTime("short")).toBe("1 min read");
  });
});
