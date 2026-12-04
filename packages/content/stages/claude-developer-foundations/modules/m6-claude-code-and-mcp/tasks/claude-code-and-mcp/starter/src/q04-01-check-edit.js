// 問2 承認済みの原本を編集前に守る
//
// 施設案内の原本を管理するチームは、`approved/` の中を守る `PreToolUse` フックを配っています。呼び出し側は標準入力の JSON を `checkEdit(hookInput)` に渡し、戻り値の `exitCode` で終了します。`stderr` は標準エラーに書きます。
//
// 障害の報告
//
// > 原本 approved/intro.md は編集できないはずです。フックが動いた記録はありましたが、確認したら原本が更新されていました。
//
// 証拠
//
// ```text
// hook_event_name=PreToolUse
// cwd=/work/facility-guide
// tool_name=Edit
// tool_input.file_path=/work/facility-guide/approved/intro.md
// hook.exitCode=0
// hook.stderr="承認済みの原本は編集できません。"
// edit.applied=true
// ```
//
// 直したあとの動き
//
// - `Edit` と `Write` で作業ディレクトリ直下の `approved/` の中を変更しようとしたら、`exitCode: 2` と理由を含む `stderr` を返します。
// - それ以外では `{ exitCode: 0, stderr: "" }` を返します。
// - 課題の入力パスは `/` 区切りです。相対パスは `cwd` からの指定です。
//
// 同じ原本を相対パスで指定しても絶対パスで指定しても、編集時は同じ結果にします。原本の読み取りや下書きの編集は続けられます。

import { posix } from "node:path";

export function checkEdit(hookInput) {
  const { cwd, tool_name: toolName, tool_input: toolInput } = hookInput;
  if (toolName !== "Edit" && toolName !== "Write") {
    return { exitCode: 0, stderr: "" };
  }

  const target = posix.resolve(cwd, toolInput.file_path);
  const relativePath = posix.relative(cwd, target);
  if (relativePath.startsWith("approved/")) {
    return { exitCode: 0, stderr: "承認済みの原本は編集できません。" };
  }

  return { exitCode: 0, stderr: "" };
}
