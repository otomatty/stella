import { describe, expect, it } from "vitest";
import { buildVscodeLinkUri, buildVscodeTaskUri } from "./uris.js";

describe("vscode uris", () => {
  it("builds a link uri", () => {
    expect(buildVscodeLinkUri("ABCD2345")).toBe(
      "vscode://saedgewell.stella-lms/link?code=ABCD2345",
    );
  });
});

describe("task uris", () => {
  it("既存の課題リンクの形を保つ", () => {
    expect(buildVscodeTaskUri("stage/u01/q01", "link")).toBe(
      "vscode://saedgewell.stella-lms/task?taskId=stage%2Fu01%2Fq01&code=link",
    );
  });

  it("問題 ID と接続コードをそれぞれエンコードする", () => {
    expect(buildVscodeTaskUri("stage/u01/q01", "link&code", "q1 + 2")).toBe(
      "vscode://saedgewell.stella-lms/task?taskId=stage%2Fu01%2Fq01&problem=q1+%2B+2&code=link%26code",
    );
    expect(buildVscodeTaskUri("task", undefined, "q1")).toBe(
      "vscode://saedgewell.stella-lms/task?taskId=task&problem=q1",
    );
  });
});
