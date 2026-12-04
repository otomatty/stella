import { describe, expect, it } from "vitest";
import { isExtensionUriPath, parseLinkCode } from "./deep-link.js";

describe("deep-link", () => {
  it.each(["link", "task"] as const)("accepts /%s with or without the leading slash", (name) => {
    expect(isExtensionUriPath(`/${name}`, name)).toBe(true);
    expect(isExtensionUriPath(name, name)).toBe(true);
    expect(isExtensionUriPath("/lesson", name)).toBe(false);
  });

  it("reads the connect code from the link query", () => {
    expect(parseLinkCode("code=ABCD2345")).toBe("ABCD2345");
    expect(parseLinkCode("")).toBeUndefined();
    expect(parseLinkCode("code=")).toBeUndefined();
  });
});
