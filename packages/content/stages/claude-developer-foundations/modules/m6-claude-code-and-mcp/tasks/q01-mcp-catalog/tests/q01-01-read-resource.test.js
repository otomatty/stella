import { describe, expect, test } from "vitest";
import { readResource } from "../src/q01-01-read-resource.js";

const guideUri = "catalog://warehouse/categories";

describe("分類表", () => {
  test("分類表の URI・本文・種類を contents に返す", () => {
    for (const text of ["A は部品", "A は部品、B は備品"]) {
      expect(readResource(guideUri, text)).toEqual({
        resultType: "complete",
        contents: [{ uri: guideUri, mimeType: "text/plain", text }],
      });
    }
    expect(() => readResource("catalog://warehouse/archive", "旧版")).toThrow(
      "unknown_resource",
    );
  });
});
