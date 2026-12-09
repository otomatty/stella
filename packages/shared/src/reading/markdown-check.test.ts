import { describe, expect, it } from "vitest";

import { closeOpenFence } from "./markdown-check.js";

describe("closeOpenFence", () => {
  it("開いたままのフェンスを閉じ、閉じているものは変えない", () => {
    expect(closeOpenFence("a\n```ts\ncode")).toBe("a\n```ts\ncode\n```");
    expect(closeOpenFence("```\ncode\n```\nafter")).toBe("```\ncode\n```\nafter");
  });

  it("改行が単独の CR でもフェンスを数える", () => {
    expect(closeOpenFence("```\rcode\r```\rafter")).toBe("```\rcode\r```\rafter");
    expect(closeOpenFence("a\r```\rcode")).toBe("a\r```\rcode\n```");
  });
});
