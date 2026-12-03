import { posix } from "node:path";

export function checkEdit(hookInput) {
  const { cwd, tool_name: toolName, tool_input: toolInput } = hookInput;
  if (toolName !== "Edit" && toolName !== "Write") {
    return { exitCode: 0, stderr: "" };
  }

  const target = posix.resolve(cwd, toolInput.file_path);
  const relativePath = posix.relative(cwd, target);
  if (relativePath.startsWith("approved/")) {
    return { exitCode: 2, stderr: "承認済みの原本は編集できません。" };
  }

  return { exitCode: 0, stderr: "" };
}
