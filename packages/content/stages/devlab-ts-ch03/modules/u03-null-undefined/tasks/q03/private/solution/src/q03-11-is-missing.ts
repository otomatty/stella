// 問11 null か undefined なら true
//     例: isMissing(null) → true
// 引数と戻り値に型注釈を付ける。
// === null と === undefined で、どちらの場合も確かめる。

export function isMissing(value: string | null | undefined): boolean {
  return value === null || value === undefined;
}

export function fieldStatus(value: string | null | undefined): "未入力" | "空欄" | "記入済み" {
  if (isMissing(value)) {
    return "未入力";
  }
  return (value ?? "").trim() === "" ? "空欄" : "記入済み";
}
