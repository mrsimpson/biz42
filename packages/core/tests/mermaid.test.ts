import { describe, expect, test } from "vite-plus/test";
import { mermaidSyntaxParser } from "../src/mermaid.ts";

// Labels once failed in Node while plain nodes parsed: every notation is
// checked with the labels that real diagrams have.
describe("mermaidSyntaxParser", () => {
  test.each(["sipoc", "turtle", "strategy-map", "flowchart"] as const)(
    "parses a labelled %s diagram",
    async (notation) => {
      const source = 'flowchart LR\n  a[Supplier] -->|delivers| b["Process"]';
      await expect(mermaidSyntaxParser.parse({ notation, source })).resolves.toMatchObject({
        ok: true,
        notation,
      });
    },
    30_000,
  );

  test("reports a broken label", async () => {
    await expect(
      mermaidSyntaxParser.parse({ notation: "sipoc", source: "flowchart LR\n  a[Supplier --> b" }),
    ).resolves.toMatchObject({ ok: false, notation: "sipoc" });
  });
});
