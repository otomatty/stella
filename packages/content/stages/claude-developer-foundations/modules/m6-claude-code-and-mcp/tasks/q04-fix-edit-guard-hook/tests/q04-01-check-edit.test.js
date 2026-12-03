import { describe, expect, test } from "vitest";
import { checkEdit } from "../src/q04-01-check-edit.js";

const input = (toolName, filePath) => ({
  hook_event_name: "PreToolUse",
  cwd: "/work/facility-guide",
  tool_name: toolName,
  tool_input: { file_path: filePath },
});

describe("checkEdit", () => {
  test("絶対パスで指定した原本の Edit を理由付きで止める", () => {
    const result = checkEdit(
      input("Edit", "/work/facility-guide/approved/intro.md"),
    );
    expect(result.exitCode).toBe(2);
    expect(result.stderr).toContain("承認済み");
  });

  test("相対パスで指定した原本の Write を止める", () => {
    const result = checkEdit(input("Write", "approved/rooms/meeting.md"));
    expect(result.exitCode).toBe(2);
    expect(result.stderr).toContain("承認済み");
  });

  test("下書きへの Edit は止めない", () => {
    expect(checkEdit(input("Edit", "draft/intro.md"))).toEqual({
      exitCode: 0,
      stderr: "",
    });
  });

  test("似た名前の別フォルダーへの Write は止めない", () => {
    expect(checkEdit(input("Write", "approved-drafts/intro.md"))).toEqual({
      exitCode: 0,
      stderr: "",
    });
  });

  test("承認済みの原本でも Read は止めない", () => {
    expect(checkEdit(input("Read", "approved/intro.md"))).toEqual({
      exitCode: 0,
      stderr: "",
    });
  });
});
